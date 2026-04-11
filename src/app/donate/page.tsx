import DonationForm from "@/components/donation/DonationForm";

export default async function DonatePage({
  searchParams,
}: {
  searchParams: Promise<{ campaignId?: string }>;
}) {
  const resolvedParams = await searchParams;
  const campaignId = resolvedParams.campaignId;

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            財團法人數位捐獻平台
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            請填寫下方表單以完成您的捐款，所有資訊將受到嚴格保護。
          </p>
        </div>
        
        <DonationForm defaultCampaignId={campaignId} />
      </div>
    </main>
  );
}
