import { useState, type FormEvent } from 'react';
import {
  X,
  CreditCard,
  Globe,
  Coins,
  CheckCircle2,
  ShieldCheck,
  Copy,
  Check,
  Loader2,
} from 'lucide-react';
import {
  usePlatform,
  type EventTicket,
  type PaymentRecord,
} from '../context/PlatformContext';
import { QrCodeSvg } from './QrCodeSvg';

const WALLET_ADDRESSES = {
  'USDT (TRC20)': 'THeziiP9xQ7mK4vR8wL2nF6bC3dE1yA9pZ',
  'Bitcoin (BTC)': 'bc1qheziip4x9m2r7k8l5v3n6c2d1f0a8s7w',
};

export function PaymentModal() {
  const { checkoutItem, closeCheckout, user, recordPayment } = usePlatform();
  const [method, setMethod] = useState<PaymentRecord['method']>('Debit Card');
  const [cryptoAsset, setCryptoAsset] = useState<keyof typeof WALLET_ADDRESSES>('USDT (TRC20)');
  const [fullName, setFullName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [cardNumber, setCardNumber] = useState('');
  const [copied, setCopied] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [receipt, setReceipt] = useState<{
    payment: PaymentRecord;
    ticket?: EventTicket;
  } | null>(null);

  if (!checkoutItem) return null;

  const handleCopyWallet = () => {
    navigator.clipboard?.writeText(WALLET_ADDRESSES[cryptoAsset]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handlePay = (e: FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      const result = recordPayment({
        userName: fullName.trim() || user?.name || 'Academy Student',
        userEmail: email.trim() || user?.email || 'student@heziipforex.com',
        item: checkoutItem,
        method,
      });
      setReceipt(result);
      setProcessing(false);
    }, 900);
  };

  const handleClose = () => {
    setReceipt(null);
    setProcessing(false);
    closeCheckout();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#041D14]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Secure Payment Checkout"
    >
      <div className="bg-white border border-[#DCE4DE] rounded-[6px] max-w-xl w-full overflow-hidden shadow-2xl my-8">
        {/* Header */}
        <div className="bg-[#062C1E] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-emerald-300">
              Hezii_P Secure Checkout · Auto-Confirmation
            </div>
            <h3 className="font-serif text-[22px] leading-tight mt-0.5">
              {checkoutItem.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 text-white/75 hover:text-white cursor-pointer"
            aria-label="Close checkout"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {receipt ? (
            <div className="space-y-5 text-center">
              <div className="mx-auto h-12 w-12 rounded-full bg-[#EDF5F0] text-[#0D6B48] flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#0D6B48] font-semibold">
                  Automatic Payment Confirmed
                </div>
                <h4 className="mt-1 font-serif text-[26px] text-[#062C1E]">
                  Welcome to Hezii_P Forex Academy
                </h4>
                <p className="mt-1 text-[13.5px] text-[#4A5D54]">
                  Receipt <span className="font-mono font-semibold">{receipt.payment.reference}</span>{' '}
                  has been recorded and emailed to <strong>{receipt.payment.userEmail}</strong>.
                </p>
              </div>

              <div className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-4 text-left text-[13px] space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#4A5D54]">Item</span>
                  <span className="font-semibold text-[#062C1E]">{receipt.payment.itemTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4A5D54]">Amount Paid</span>
                  <span className="font-mono font-semibold text-[#0D6B48]">
                    ${receipt.payment.amountUsd} USD
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4A5D54]">Payment Method</span>
                  <span className="text-[#062C1E]">{receipt.payment.method}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4A5D54]">Status</span>
                  <span className="font-mono text-[#0D6B48] font-semibold">CONFIRMED</span>
                </div>
              </div>

              {receipt.ticket && (
                <div className="bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-5 flex flex-col sm:flex-row items-center gap-5 text-left">
                  <QrCodeSvg value={receipt.ticket.qrPayload} size={116} />
                  <div className="space-y-1 text-[12.5px]">
                    <div className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#0D6B48] font-semibold">
                      QR Attendance Ticket Generated
                    </div>
                    <div className="font-mono font-bold text-[15px] text-[#062C1E]">
                      {receipt.ticket.id}
                    </div>
                    <div className="text-[#2F4239]">{receipt.ticket.eventTitle}</div>
                    <div className="text-[#4A5D54]">{receipt.ticket.eventDate}</div>
                    <div className="text-[11px] text-[#4A5D54]">
                      Present this QR code at the venue entrance for instant check-in.
                    </div>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleClose}
                className="w-full bg-[#062C1E] hover:bg-[#0B3D2A] text-white text-[13.5px] font-medium py-3 rounded-[3px] cursor-pointer"
              >
                Done & Continue
              </button>
            </div>
          ) : (
            <form onSubmit={handlePay} className="space-y-5">
              {/* Order Summary */}
              <div className="flex items-center justify-between bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] px-4 py-3">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#4A5D54]">
                    {checkoutItem.category}
                  </div>
                  <div className="text-[14px] font-semibold text-[#062C1E]">
                    {checkoutItem.title}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-serif text-[26px] leading-none text-[#062C1E]">
                    ${checkoutItem.amountUsd}
                  </div>
                  <div className="text-[10px] font-mono text-[#4A5D54]">USD</div>
                </div>
              </div>

              {/* Payment Method Tabs */}
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#4A5D54] mb-2">
                  Select Payment Method
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'Debit Card', label: 'Debit Card', icon: CreditCard },
                      { id: 'Crypto (USDT/BTC)', label: 'Crypto', icon: Coins },
                      { id: 'International Payment', label: 'International', icon: Globe },
                    ] as const
                  ).map((m) => {
                    const Icon = m.icon;
                    const active = method === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMethod(m.id)}
                        className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-[3px] border text-[12px] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#062C1E] text-white border-[#062C1E]'
                            : 'bg-[#FAFBF9] text-[#2F4239] border-[#DCE4DE] hover:border-[#062C1E]'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${active ? 'text-emerald-300' : 'text-[#0D6B48]'}`} />
                        <span>{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Customer Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#4A5D54] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Tunde Adeyemi"
                    className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#062C1E]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#4A5D54] mb-1">
                    Email for Receipt
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#062C1E]"
                  />
                </div>
              </div>

              {/* Method-Specific Fields */}
              {method === 'Debit Card' && (
                <div className="space-y-3 bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-4">
                  <div className="text-[11px] font-mono uppercase text-[#0D6B48]">
                    Visa · Mastercard · Verve (Instant Auto-Confirmation)
                  </div>
                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="Card Number (e.g. 4242 •••• •••• 4242)"
                    className="w-full bg-white border border-[#DCE4DE] rounded-[3px] px-3 py-2 text-[13.5px] font-mono focus:outline-none focus:border-[#062C1E]"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="MM / YY"
                      className="w-full bg-white border border-[#DCE4DE] rounded-[3px] px-3 py-2 text-[13.5px] font-mono focus:outline-none focus:border-[#062C1E]"
                    />
                    <input
                      type="text"
                      required
                      placeholder="CVC"
                      className="w-full bg-white border border-[#DCE4DE] rounded-[3px] px-3 py-2 text-[13.5px] font-mono focus:outline-none focus:border-[#062C1E]"
                    />
                  </div>
                </div>
              )}

              {method === 'Crypto (USDT/BTC)' && (
                <div className="space-y-3 bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-4">
                  <div className="flex items-center gap-2">
                    {(Object.keys(WALLET_ADDRESSES) as (keyof typeof WALLET_ADDRESSES)[]).map(
                      (asset) => (
                        <button
                          key={asset}
                          type="button"
                          onClick={() => setCryptoAsset(asset)}
                          className={`px-3 py-1 rounded-[2px] text-[11px] font-mono cursor-pointer ${
                            cryptoAsset === asset
                              ? 'bg-[#062C1E] text-emerald-300'
                              : 'bg-white border border-[#DCE4DE] text-[#4A5D54]'
                          }`}
                        >
                          {asset}
                        </button>
                      ),
                    )}
                  </div>
                  <div className="text-[12px] text-[#4A5D54]">
                    Send exactly <strong>${checkoutItem.amountUsd}</strong> worth of {cryptoAsset} to:
                  </div>
                  <div className="flex items-center gap-2 bg-white border border-[#DCE4DE] rounded-[3px] px-3 py-2">
                    <code className="text-[11.5px] font-mono text-[#062C1E] truncate flex-1">
                      {WALLET_ADDRESSES[cryptoAsset]}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyWallet}
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-[#0D6B48] cursor-pointer shrink-0"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              )}

              {method === 'International Payment' && (
                <div className="space-y-2.5 bg-[#FAFBF9] border border-[#DCE4DE] rounded-[4px] p-4 text-[13px] text-[#3F5249]">
                  <div className="text-[11px] font-mono uppercase text-[#0D6B48] font-semibold">
                    Stripe Global · PayPal · Wise · SWIFT Wire
                  </div>
                  <p>
                    Supports USD, GBP, EUR, CAD, and ZAR international debit/credit cards and instant
                    cross-border settlement with automatic enrollment activation.
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={processing}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] disabled:opacity-60 text-white text-[14px] font-medium py-3.5 rounded-[3px] transition-colors cursor-pointer"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Confirming Payment Automatically...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-emerald-300" />
                    Pay ${checkoutItem.amountUsd} USD & Confirm Instantly
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
