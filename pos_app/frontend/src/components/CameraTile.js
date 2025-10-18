import React, { useEffect, useRef, useState } from 'react';
import api from '../api';

/**
 * @param {{id?: any, label?: any, onRecognized?: (plate:string)=>void}} props
 */
export default function CameraTile({ id, label, onRecognized }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [streaming, setStreaming] = useState(false);
  const [starting, setStarting] = useState(true);
  const [error, setError] = useState(null);

  // start camera stream; exposed as `start` for retry
  useEffect(() => {
    let mounted = true;
    const start = async () => {
      setStarting(true);
      setError(null);
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (!mounted) return;
        const v = /** @type {HTMLVideoElement|null} */ (videoRef.current);
        if (v) {
          // @ts-ignore srcObject exists on video elements
          v.srcObject = stream;
          await v.play();
          setStreaming(true);
        }
      } catch (err) {
        console.error('Camera start error', err);
        const anyErr = /** @type {any} */ (err);
        setError(anyErr?.message || 'Camera unavailable');
        setStreaming(false);
      } finally {
        setStarting(false);
      }
    };

    start();
    return () => {
      mounted = false;
      const v = /** @type {HTMLVideoElement|null} */ (videoRef.current);
      // @ts-ignore
      const s = v && v.srcObject;
      if (s) {
        const ms = /** @type {MediaStream} */ (s);
        ms.getTracks().forEach((t /** @type {MediaStreamTrack} */) => t.stop());
      }
    };
  }, []);

  const captureAndRecognize = async () => {
    if (!streaming) return;
  const video = /** @type {HTMLVideoElement|null} */ (videoRef.current);
  const canvas = /** @type {HTMLCanvasElement|null} */ (canvasRef.current);
  if (!video || !canvas) return;
  const ctx = /** @type {CanvasRenderingContext2D|null} */ (canvas.getContext('2d'));
  canvas.width = video.videoWidth || 640;
  canvas.height = video.videoHeight || 360;
  if (ctx) ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    try {
      const res = await api.post('/plates/recognize', { image: dataUrl });
  if (res.data?.plate && typeof onRecognized === 'function') onRecognized(res.data.plate);
    } catch (err) {
      console.error('recognize error', err);
    }
  };

  return (
    <div>
      <div className="mb-2 text-sm font-medium text-gray-700">{label}</div>
      <div className="w-full h-40 bg-gray-50 rounded-2xl overflow-hidden flex flex-col relative">
        {starting && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100/70">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 p-4 text-center">
            <div className="text-sm text-red-600 mb-2">{error}</div>
            <button onClick={() => {
              // retry by reloading the page of this component (simple approach)
              try { window.location.reload(); } catch (e) { /* noop */ }
            }} className="px-3 py-1 bg-red-600 text-white rounded">Retry</button>
          </div>
        )}

        <video ref={videoRef} className="w-full h-full object-cover" muted playsInline />
        <canvas ref={canvasRef} className="hidden" />
        <div className="flex items-center justify-between p-2 bg-white">
          <span className="text-xs text-gray-600">Live</span>
          <button disabled={!streaming} onClick={captureAndRecognize} className={`text-xs px-3 py-1 rounded ${streaming ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-400'}`}>Capture</button>
        </div>
      </div>
    </div>
  );
}
