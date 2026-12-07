import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Award, CheckCircle2, Search, XCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { QrCodeSvg } from '../components/QrCodeSvg';
import { usePlatform } from '../context/PlatformContext';

export function CertificateVerifyPage() {
  const { certificates } = usePlatform();
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('id') ?? '';

  const [inputId, setInputId] = useState(initialId);
  const [searchedId, setSearchedId] = useState(initialId);

  const match = searchedId
    ? certificates.find(
        (c) => c.id.toLowerCase() === searchedId.trim().toLowerCase(),
      )
    : undefined;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSearchedId(inputId.trim());
  };

  return (
    <>
      <PageHeader
        eyebrow="Official Credential Registry"
        title="Certificate Verification"
        description="Verify the authenticity of any Hezii_P Forex Academy graduation or mentorship certificate using its unique Certificate ID."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Verify Certificate' }]}
      />

      <section className="py-16 bg-[#FAFBF9]">
        <div className="max-w-2xl mx-auto px-4 space-y-6">
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-[#DCE4DE] rounded-[6px] p-6 space-y-4"
          >
            <label className="block text-[11px] font-mono uppercase tracking-wider text-[#0D6B48] font-semibold">
              Enter Certificate ID
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                required
                value={inputId}
                onChange={(e) => setInputId(e.target.value)}
                placeholder="e.g. HZP-2026-8841"
                className="flex-1 bg-[#FAFBF9] border border-[#DCE4DE] rounded-[3px] px-4 py-3 text-[14px] font-mono uppercase"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#062C1E] hover:bg-[#0B3D2A] text-white font-medium text-[14px] px-6 py-3 rounded-[3px] cursor-pointer"
              >
                <Search className="w-4 h-4 text-emerald-300" />
                Verify
              </button>
            </div>
            <div className="text-[12px] text-[#4A5D54] flex flex-wrap items-center gap-2">
              <span>Sample IDs:</span>
              {certificates.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setInputId(c.id);
                    setSearchedId(c.id);
                  }}
                  className="font-mono text-[11.5px] text-[#0D6B48] underline cursor-pointer"
                >
                  {c.id}
                </button>
              ))}
            </div>
          </form>

          {searchedId && (
            <div className="bg-white border border-[#DCE4DE] rounded-[6px] p-6 sm:p-8">
              {match ? (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#EDF5F0] text-[#0D6B48] text-[11px] font-mono uppercase font-semibold rounded-[2px]">
                      <CheckCircle2 className="w-4 h-4" />
                      Authentic & Verified
                    </div>
                    <h2 className="font-serif text-[28px] text-[#062C1E]">
                      {match.studentName}
                    </h2>
                    <div className="text-[14.5px] font-medium text-[#2F4239]">
                      {match.courseTitle}
                    </div>
                    <div className="text-[12.5px] font-mono text-[#4A5D54] space-y-0.5 pt-1">
                      <div>Certificate ID: {match.id}</div>
                      <div>Issued: {match.issueDate}</div>
                      <div>Standing: {match.grade}</div>
                    </div>
                  </div>
                  <div className="text-center space-y-2">
                    <QrCodeSvg value={`HEZIIP-CERT|${match.id}`} size={116} />
                    <div className="text-[10px] font-mono uppercase text-[#4A5D54] flex items-center justify-center gap-1">
                      <Award className="w-3 h-3 text-[#0D6B48]" />
                      Official Seal
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-2 py-4">
                  <XCircle className="w-10 h-10 text-rose-600 mx-auto" />
                  <h3 className="font-serif text-[24px] text-[#062C1E]">
                    Certificate Not Found
                  </h3>
                  <p className="text-[13.5px] text-[#4A5D54]">
                    No verified record matched <strong className="font-mono">{searchedId}</strong>.
                    Please double-check the ID or contact admissions.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
