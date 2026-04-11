import { WishList } from "@/components/donation/WishList";

export default function MaterialsPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
            物資需求看板 (Wish List)
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            請選擇我們目前正在募集的物資並提交您的捐贈意願。
            審核通過後，您將收到物流寄件資訊。
          </p>
        </div>
        
        <WishList />
      </div>
    </main>
  );
}
