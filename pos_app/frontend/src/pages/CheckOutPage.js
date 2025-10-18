import React, { useState, useEffect } from 'react';
import api from '../api';
import { format } from 'date-fns';
import CameraTile from '../components/CameraTile';

export default function CheckOutPage() {
  const [plate, setPlate] = useState('');
  const [ticket, setTicket] = useState(/** @type {any} */ (null));
  const [message, setMessage] = useState(/** @type {any} */ (null));
  const [activeTab, setActiveTab] = useState('casual');
  const [cashierName, setCashierName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [amountPaid, setAmountPaid] = useState('');
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [loadingCheckout, setLoadingCheckout] = useState(false);

  const fmtRupiah = (n) => {
    if (n == null) return '—';
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);
  };
  /** @param {any} e */
  const preview = async (e) => {
    e.preventDefault();
    setMessage(null);
    setTicket(null);
    setLoadingPreview(true);
    try {
      const payload = { plate: plate.trim().toUpperCase() };
      const res = await api.post('/tickets/preview', payload);
      setTicket(res.data);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data || 'Not found' });
    } finally {
      setLoadingPreview(false);
    }
  };

  // programmatic preview helper
  /** @param {string} plateStr */
  const doPreview = async (plateStr) => {
    setMessage(null);
    setTicket(null);
    setLoadingPreview(true);
    try {
      const payload = { plate: plateStr.trim().toUpperCase() };
      const res = await api.post('/tickets/preview', payload);
      setTicket(res.data);
    } catch (err) {
      const anyErr = /** @type {any} */ (err);
      setMessage({ type: 'error', text: anyErr.response?.data || 'Not found' });
    } finally {
      setLoadingPreview(false);
    }
  };

  /** @param {string} cashier @param {string} payment */
  const checkout = async (cashier, payment) => {
    try {
      setLoadingCheckout(true);
      const payload = /** @type {any} */ ({ plate: plate.trim().toUpperCase(), cashierName: cashier, paymentMethod: payment });
      if (amountPaid) payload.amountPaid = parseInt(amountPaid, 10);
      const res = await api.post('/tickets/checkout', payload);
      setTicket(res.data);
      setMessage({ type: 'success', text: 'Transaction completed' });
    } catch (err) {
      const anyErr = /** @type {any} */ (err);
      setMessage({ type: 'error', text: anyErr.response?.data || 'Error' });
    } finally {
      setLoadingCheckout(false);
    }
  };

  // Keyboard shortcuts handlers
  useEffect(() => {
    /** @param {KeyboardEvent} ev */
    const handler = (ev) => {
      if (ev.key === 'F3') {
        ev.preventDefault();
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

  // Footer button handlers (same behavior)
  const handleConventional = () => { setMessage({ type: 'success', text: 'Switched to Conventional mode (F3)' }); setActiveTab('conventional'); };
  const handleCasualMember = () => { setMessage({ type: 'success', text: 'Selected Casual Member (F12)' }); setActiveTab('casual'); };
  const handleExitManual = () => { setMessage({ type: 'success', text: 'Exit Manual triggered (F12)' }); setActiveTab('exit'); };
  const handleEntryManual = () => { setMessage({ type: 'success', text: 'Entry Manual triggered (F12)' }); setActiveTab('entry'); };

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      {/* HEADER */}
      <div className="px-8 py-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold text-gray-800">Check-Out</h1>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-1">
        {/* LEFT SIDE - 2x2 Camera Grid + Form Below */}
        <div className="w-2/3 p-8">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <CameraTile id="entry" label="Entry Camera" onRecognized={(p) => { setPlate(p); setMessage({ type: 'success', text: `Plate recognized: ${p}` }); doPreview(p); }} />
            <CameraTile id="exit" label="Exit Camera" onRecognized={(p) => { setPlate(p); setMessage({ type: 'success', text: `Plate recognized (exit): ${p}` }); doPreview(p); }} />
            <CameraTile id="faceEntry" label="Face Entry Camera" onRecognized={(p) => { /* face camera may be used for face-match later */ setMessage({ type: 'info', text: 'Face snapshot captured' }); }} />
            <CameraTile id="faceExit" label="Face Exit Camera" onRecognized={(p) => { setMessage({ type: 'info', text: 'Face snapshot captured' }); }} />
          </div>

          <form onSubmit={preview} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Plat Nomor Kendaraan <span className="text-xs text-gray-400">(F7)</span></label>
              <input
                value={plate}
                onChange={(e) => setPlate(e.target.value.toUpperCase())}
                placeholder="Vehicle Plate Number"
                required
                className="w-full border border-blue-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
              />
            </div>

            <div>
              <button type="submit" className="w-40 bg-red-200 text-red-600 font-medium py-3 rounded-full hover:bg-red-300 transition" disabled={loadingPreview}>{loadingPreview ? 'Loading...' : 'Get Ticket'}</button>
            </div>
          </form>

          {/* small preview under the form */}
          {ticket && (
            <div className="p-4 bg-gray-50 rounded mt-4">
              <div className="text-sm text-gray-500">Plate</div>
              <div className="font-semibold text-lg">{ticket?.plate}</div>
              <div className="mt-2 text-sm text-gray-500">Check-in</div>
              <div className="text-gray-700">{ticket?.checkinTime ? format(new Date(ticket.checkinTime), 'yyyy-MM-dd HH:mm:ss') : '-'}</div>
            </div>
          )}
        </div>

        {/* RIGHT SIDE - Info + Submit (matches CheckIn widths/padding) */}
        <div className="w-1/3 border-l border-gray-200 p-8 flex flex-col justify-between">
          <div>
            <div className="text-center">
              <div className="text-sm text-gray-500">{new Date().toLocaleString()}</div>
              <div className="text-xs text-gray-400 mt-1">Pintu Keluar</div>
            </div>

            <div className="mt-6 text-sm text-gray-500">Use the camera grid or enter plate on the left to lookup a ticket.</div>

            {/* Info panel after preview */}
            {ticket && (
              <div className="mt-6">
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-sm text-gray-500">Total Price</div>
                  <div className="text-red-600 font-extrabold text-2xl mt-1">{ticket?.price ? fmtRupiah(ticket.price) : '—'}</div>

                  <div className="mt-4 text-sm text-gray-500">Ticket No</div>
                  <div className="text-gray-700">{ticket?.ticketNumber || '—'}</div>

                  <div className="mt-4">
                    <label className="block text-sm text-gray-500">Cashier</label>
                    <input className="mt-2 p-3 border rounded-lg w-full" value={cashierName} onChange={e => setCashierName(e.target.value)} placeholder="Cashier name" />
                  </div>

                  <div className="mt-3">
                    <label className="block text-sm text-gray-500">Payment Method</label>
                    <input className="mt-2 p-3 border rounded-lg w-full" value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)} placeholder="Cash / QR / Card" />
                  </div>

                  <div className="mt-3">
                    <label className="block text-sm text-gray-500">Amount Paid (Rp)</label>
                    <input className="mt-2 p-3 border rounded-lg w-full" value={amountPaid} onChange={e => setAmountPaid(e.target.value)} placeholder="0" />
                  </div>

                  <div className="mt-4">
                    <div className="text-sm text-gray-500">Change</div>
                    <div className="text-lg font-semibold">{ticket?.changeAmount != null ? fmtRupiah(ticket.changeAmount) : '—'}</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6">
            <button
              onClick={() => checkout(cashierName, paymentMethod)}
              className="w-full bg-red-200 text-red-600 font-medium py-3 rounded-full hover:bg-red-300 transition"
              disabled={loadingCheckout}
            >
              {loadingCheckout ? 'Processing...' : 'Submit Transaction'}
            </button>
            <div className="text-center mt-2 text-xs text-blue-500">Atur Ulang Halaman (F5)</div>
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
          <button onClick={handleConventional} className="font-medium text-gray-800">Conventional (F3)</button>
          <button onClick={handleCasualMember} className="text-gray-500">Casual Member (F12)</button>
          <button onClick={handleExitManual} className="text-gray-500">Exit Manual (F12)</button>
          <button onClick={handleEntryManual} className="text-gray-500">Entry Manual (F12)</button>
        </div>
      </div>

      {/* FEEDBACK MESSAGE (fixed) */}
      {message && (
        <div
          className={`fixed bottom-6 right-6 px-4 py-3 rounded-md shadow-lg text-white ${
            message?.type === 'success' ? 'bg-green-600' : 'bg-red-600'
          }`}
        >
          {message?.text}
        </div>
      )}

      {/* SAVED TICKET / TRANSACTION */}
      {ticket && (
        <div className="fixed bottom-20 right-6 bg-white shadow-xl rounded-xl p-4 border border-gray-200 w-64">
          <div><strong>Ticket No:</strong> {ticket?.ticketNumber}</div>
          <div><strong>Plate:</strong> {ticket?.plate}</div>
          <div><strong>Check-in:</strong> {ticket?.checkinTime ? new Date(ticket.checkinTime).toLocaleString() : '-'}</div>
          <div><strong>Check-out:</strong> {ticket?.checkoutTime ? new Date(ticket.checkoutTime).toLocaleString() : '-'}</div>
        </div>
      )}
    </div>
  );
}
