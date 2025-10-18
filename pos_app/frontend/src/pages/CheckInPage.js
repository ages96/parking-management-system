import React, { useState } from 'react';
import api from '../api';
import { useEffect } from 'react';
import CameraTile from '../components/CameraTile';

export default function CheckInPage() {
  const [plate, setPlate] = useState('');
  const [vehicleType, setVehicleType] = useState('MOBIL [M]');
  const [message, setMessage] = useState(/** @type {any} */ (null));
  const [savedTicket, setSavedTicket] = useState(/** @type {any} */ (null));
  const [activeTab, setActiveTab] = useState('conventional');

  const doSubmit = async () => {
    setMessage(null);
    try {
      const payload = { plate: plate.trim().toUpperCase(), vehicleType };
      const res = await api.post('/tickets/checkin', payload);
      setMessage({
        type: 'success',
        text: `Checked in: ${res.data.plate} at ${new Date(res.data.checkinTime).toLocaleString()}`
      });
      setSavedTicket(res.data);
      setPlate('');
      setVehicleType('MOBIL [M]');
    } catch (err) {
      const anyErr = /** @type {any} */ (err);
      setMessage({ type: 'error', text: anyErr.response?.data || anyErr.message });
    }
  };

  /** @param {import('react').FormEvent<HTMLFormElement>} e */
  const submit = async (e) => {
    e.preventDefault();
    await doSubmit();
  };

  const handleClickSubmit = async () => {
    await doSubmit();
  };

  // Footer button handlers (local)
  const handleConventional = () => setMessage({ type: 'success', text: 'Switched to Conventional mode (F3)' });
  const handleCasualMember = () => setMessage({ type: 'success', text: 'Selected Casual Member (F12)' });
  const handleExitManual = () => setMessage({ type: 'success', text: 'Exit Manual triggered (F12)' });
  const handleEntryManual = () => setMessage({ type: 'success', text: 'Entry Manual triggered (F12)' });

  // Keyboard shortcuts handlers
  useEffect(() => {
  /** @param {KeyboardEvent} ev */
  const handler = (ev) => {
      if (ev.key === 'F3') {
        ev.preventDefault();
        // toggle conventional mode (demo: just show message)
        setMessage({ type: 'success', text: 'Switched to Conventional mode (F3)' });
      }

      if (ev.key === 'F12') {
        ev.preventDefault();
        if (ev.shiftKey) {
          setMessage({ type: 'success', text: 'Selected Casual Member (Shift+F12)' });
        } else if (ev.ctrlKey || ev.metaKey) {
          setMessage({ type: 'success', text: 'Exit Manual triggered (Ctrl+F12)' });
        } else if (ev.altKey) {
          setMessage({ type: 'success', text: 'Entry Manual triggered (Alt+F12)' });
        }
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      {/* HEADER */}
      <div className="px-8 py-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold text-gray-800">Check-in</h1>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-1">
        {/* LEFT SIDE - Camera + Form */}
        <div className="w-2/3 p-8">
          <div className="grid grid-cols-1 md:grid-cols-1 gap-4 mb-4">
            <CameraTile id="entry" label="Entry Camera" onRecognized={(p) => { setPlate(p); setMessage({ type: 'success', text: `Plate recognized: ${p}` }); }} />
          </div>

          <form onSubmit={submit} className="space-y-6">
            {/* Plate Input */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Plat Nomor Kendaraan <span className="text-xs text-gray-400">(F7)</span>
              </label>
              <input
                value={plate}
                onChange={(e) => setPlate(e.target.value.toUpperCase())}
                placeholder="Vehicle Plate Number"
                required
                className="w-full border border-blue-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
              />
            </div>

            {/* Vehicle Type Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Jenis Kendaraan <span className="text-xs text-gray-400">(F8)</span>
              </label>
              <select
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none text-gray-700"
              >
                <option>MOBIL [M]</option>
                <option>MOTOR [C]</option>
                <option>TRUCK [T]</option>
              </select>
            </div>
          </form>
        </div>

        {/* RIGHT SIDE - Info + Submit */}
        <div className="w-1/3 border-l border-gray-200 p-8 flex flex-col justify-between">
          <div className="text-center">
            <div className="text-sm text-gray-500">19 Jan 2022 12:59:54</div>
            <div className="text-xs text-gray-400 mt-1">Pintu Masuk</div>

            <div className="mt-6 text-left text-sm text-gray-500 space-y-2">
              <div className="flex justify-between">
                <span>Jenis Parkir</span> <span>-</span>
              </div>
              <div className="flex justify-between">
                <span>Member Expired</span> <span>-</span>
              </div>
              <div className="flex justify-between">
                <span>Nama Member</span> <span>-</span>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <button
              onClick={handleClickSubmit}
              className="w-full bg-red-200 text-red-600 font-medium py-3 rounded-full hover:bg-red-300 transition"
            >
              Cetak Ticket
            </button>
            <div className="text-center mt-2 text-xs text-blue-500">
              Atur Ulang Halaman (F5)
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER MENU BAR */}
      <div className="flex items-center justify-between bg-gray-100 border-t border-gray-300 px-6 py-3 text-sm text-gray-700">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
          <span>CONVENTIONAL / PARKEE Office Agent</span>
        </div>
        <div className="flex gap-6">
          <button onClick={() => { handleConventional(); setActiveTab('conventional'); }} className={activeTab === 'conventional' ? 'font-medium text-red-600' : 'font-medium text-gray-800'}>Conventional (F3)</button>
          <button onClick={() => { handleCasualMember(); setActiveTab('casual'); }} className={activeTab === 'casual' ? 'text-red-600' : 'text-gray-500'}>Casual Member (F12)</button>
          <button onClick={() => { handleExitManual(); setActiveTab('exit'); }} className={activeTab === 'exit' ? 'text-red-600' : 'text-gray-500'}>Exit Manual (F12)</button>
          <button onClick={() => { handleEntryManual(); setActiveTab('entry'); }} className={activeTab === 'entry' ? 'text-red-600' : 'text-gray-500'}>Entry Manual (F12)</button>
        </div>
      </div>

      {/* FEEDBACK MESSAGE */}
      {message && (
        <div
          className={`fixed bottom-6 right-6 px-4 py-3 rounded-md shadow-lg text-white ${
            message.type === 'success' ? 'bg-green-600' : 'bg-red-600'
          }`}
        >
          {message.text}
        </div>
      )}

      {/* SAVED TICKET */}
      {savedTicket && (
        <div className="fixed bottom-20 right-6 bg-white shadow-xl rounded-xl p-4 border border-gray-200 w-64">
          <div><strong>Ticket No:</strong> {savedTicket.ticketNumber}</div>
          <div><strong>Plate:</strong> {savedTicket.plate}</div>
          <div><strong>Check-in:</strong> {new Date(savedTicket.checkinTime).toLocaleString()}</div>
        </div>
      )}
    </div>
  );
}
