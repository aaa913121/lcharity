"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Search, Check, X, Package, ExternalLink, Image as ImageIcon } from "lucide-react";

// Mock Data for Material Donations
const INITIAL_MATERIALS = [
  {
    id: "MD-260408-01",
    donorName: "林*如",
    itemName: "成人紙尿褲 (M號)",
    quantity: 10,
    unit: "包",
    status: "PENDING_REVIEW",
    date: "2026-04-08 14:30",
    notes: "全新未拆封，效期到2028年",
    images: ["https://placehold.co/400x300?text=Diapers"],
    logisticsCode: "",
  },
  {
    id: "MD-260407-05",
    donorName: "陳*志",
    itemName: "輪椅 (一般型)",
    quantity: 1,
    unit: "台",
    status: "PENDING_REVIEW",
    date: "2026-04-07 09:15",
    notes: "約九成新，有些微使用痕跡但功能正常",
    images: ["https://placehold.co/400x300?text=Wheelchair"],
    logisticsCode: "",
  },
  {
    id: "MD-260406-12",
    donorName: "王*明",
    itemName: "罐頭食品 (易開罐)",
    quantity: 50,
    unit: "罐",
    status: "APPROVED",
    date: "2026-04-06 11:20",
    notes: "玉米罐頭，效期2027/05",
    images: [],
    logisticsCode: "Fami-987654321",
  },
  {
    id: "MD-260405-22",
    donorName: "善心人士",
    itemName: "營養補充品 (安素/亞培)",
    quantity: 2,
    unit: "箱",
    status: "SHIPPED",
    date: "2026-04-05 16:45",
    notes: "完整兩箱",
    images: [],
    logisticsCode: "HCT-1234567890",
  },
  {
    id: "MD-260401-08",
    donorName: "李*華",
    itemName: "舊衣物",
    quantity: 3,
    unit: "袋",
    status: "REJECTED",
    date: "2026-04-01 10:00",
    notes: "冬季外套數件",
    images: ["https://placehold.co/400x300?text=Clothes"],
    logisticsCode: "",
    adminNotes: "目前無舊衣物需求，已婉拒並建議轉贈其他單位。",
  },
];

export default function MaterialReviewPage() {
  const [materials, setMaterials] = useState(INITIAL_MATERIALS);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState<typeof INITIAL_MATERIALS[0] | null>(null);
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);

  const filteredMaterials = materials.filter(m => 
    m.itemName.includes(searchTerm) || 
    m.donorName.includes(searchTerm) || 
    m.id.includes(searchTerm)
  );

  const handleStatusChange = (id: string, newStatus: string, adminNotes: string = "") => {
    setMaterials(materials.map(m => 
      m.id === id 
        ? { ...m, status: newStatus, adminNotes: adminNotes, logisticsCode: newStatus === 'APPROVED' ? `CODE-${Math.floor(Math.random()*100000)}` : m.logisticsCode } 
        : m
    ));
    setIsReviewDialogOpen(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PENDING_REVIEW": return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">待審核</Badge>;
      case "APPROVED": return <Badge className="bg-blue-500">已核准 (待寄出)</Badge>;
      case "SHIPPED": return <Badge className="bg-indigo-500">運送中</Badge>;
      case "RECEIVED": return <Badge className="bg-green-500">已入庫</Badge>;
      case "REJECTED": return <Badge variant="destructive">已婉拒</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">物資審核與入庫</h2>
        <p className="text-muted-foreground mt-2">
          審查捐贈者提交的物資意願、派發物流代碼，並進行最終入庫點收。
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <CardTitle>捐贈意願清單</CardTitle>
            <CardDescription>
              列出所有透過前台 Wish List 提交的物資捐贈意願。
            </CardDescription>
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                type="search"
                placeholder="搜尋捐贈者、物品或單號..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>單號/日期</TableHead>
                <TableHead>捐贈者</TableHead>
                <TableHead>物品名稱與數量</TableHead>
                <TableHead>狀態</TableHead>
                <TableHead>物流資訊</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMaterials.map((material) => (
                <TableRow key={material.id}>
                  <TableCell>
                    <div className="font-medium">{material.id}</div>
                    <div className="text-xs text-gray-500">{material.date}</div>
                  </TableCell>
                  <TableCell>{material.donorName}</TableCell>
                  <TableCell>
                    <div className="font-medium">{material.itemName}</div>
                    <div className="text-sm text-gray-600">{material.quantity} {material.unit}</div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(material.status)}
                  </TableCell>
                  <TableCell>
                    {material.logisticsCode ? (
                      <span className="text-sm font-mono bg-gray-100 px-2 py-1 rounded">{material.logisticsCode}</span>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    {material.status === "PENDING_REVIEW" && (
                      <Button 
                        size="sm" 
                        onClick={() => { setSelectedMaterial(material); setIsReviewDialogOpen(true); }}
                      >
                        審核意願
                      </Button>
                    )}
                    {material.status === "SHIPPED" && (
                      <Button 
                        size="sm" 
                        variant="default"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleStatusChange(material.id, "RECEIVED")}
                      >
                        <Package className="mr-2 h-4 w-4" /> 點收入庫
                      </Button>
                    )}
                    {(material.status === "APPROVED" || material.status === "RECEIVED" || material.status === "REJECTED") && (
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => { setSelectedMaterial(material); setIsReviewDialogOpen(true); }}
                      >
                        檢視詳情
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
              {filteredMaterials.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                    找不到符合條件的物資捐贈意願
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isReviewDialogOpen} onOpenChange={setIsReviewDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>物資意願審核詳情</DialogTitle>
            <DialogDescription>
              單號：{selectedMaterial?.id} | 提交時間：{selectedMaterial?.date}
            </DialogDescription>
          </DialogHeader>
          
          {selectedMaterial && (
            <div className="space-y-6 py-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-semibold text-gray-500">捐贈者</span>
                  <p className="mt-1 font-medium text-lg">{selectedMaterial.donorName}</p>
                </div>
                <div>
                  <span className="font-semibold text-gray-500">欲捐贈物品</span>
                  <p className="mt-1 font-medium text-lg text-primary">{selectedMaterial.itemName} <span className="text-gray-600 text-base">x {selectedMaterial.quantity} {selectedMaterial.unit}</span></p>
                </div>
              </div>

              <div>
                <span className="font-semibold text-gray-500 text-sm">物資狀況備註</span>
                <div className="mt-1 p-3 bg-gray-50 rounded-md border text-sm">
                  {selectedMaterial.notes || "無備註"}
                </div>
              </div>

              {selectedMaterial.images.length > 0 && (
                <div>
                  <span className="font-semibold text-gray-500 text-sm flex items-center gap-2"><ImageIcon className="h-4 w-4" /> 上傳照片</span>
                  <div className="mt-2 flex gap-2 overflow-x-auto pb-2">
                    {selectedMaterial.images.map((img, idx) => (
                      <div key={idx} className="relative h-32 w-48 rounded-md overflow-hidden border border-gray-200 shrink-0">
                        {/* Using standard img tag for prototype simplicity, normally use next/image */}
                        <img src={img} alt={`捐贈照片 ${idx+1}`} className="object-cover w-full h-full" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedMaterial.adminNotes && selectedMaterial.status === 'REJECTED' && (
                 <div>
                 <span className="font-semibold text-red-500 text-sm">婉拒原因 (管理員備註)</span>
                 <div className="mt-1 p-3 bg-red-50 rounded-md border border-red-100 text-sm text-red-800">
                   {selectedMaterial.adminNotes}
                 </div>
               </div>
              )}

              {selectedMaterial.status === "PENDING_REVIEW" && (
                <div className="pt-4 border-t space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="adminNotes">審核備註 (選填，若婉拒建議填寫原因)</Label>
                    <Input id="adminNotes" placeholder="填寫內部備註或婉拒原因..." />
                  </div>
                  
                  <div className="flex gap-3 justify-end pt-2">
                    <Button 
                      variant="destructive" 
                      onClick={() => {
                        const note = (document.getElementById('adminNotes') as HTMLInputElement).value;
                        handleStatusChange(selectedMaterial.id, 'REJECTED', note);
                      }}
                    >
                      <X className="mr-2 h-4 w-4" /> 婉拒捐贈
                    </Button>
                    <Button 
                      variant="default"
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={() => {
                        const note = (document.getElementById('adminNotes') as HTMLInputElement).value;
                        handleStatusChange(selectedMaterial.id, 'APPROVED', note);
                        alert("已核准！系統將自動產生物流代碼並發送通知給捐贈者。");
                      }}
                    >
                      <Check className="mr-2 h-4 w-4" /> 核准並派發代碼
                    </Button>
                  </div>
                </div>
              )}
              
              {selectedMaterial.status !== "PENDING_REVIEW" && (
                <div className="pt-4 border-t flex justify-end">
                   <Button variant="outline" onClick={() => setIsReviewDialogOpen(false)}>關閉</Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
