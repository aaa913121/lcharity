import MaterialRequestList from "@/components/materials/MaterialRequestList";

export default function MaterialsPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            物資需求看板
          </h1>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            我們長期需要以下物資來支持弱勢群體的生活。如果您有餘力，歡迎透過本平台捐贈全新或二手八成新以上的物資。
          </p>
        </div>
        
        <MaterialRequestList />
      </div>
    </main>
  );
}
