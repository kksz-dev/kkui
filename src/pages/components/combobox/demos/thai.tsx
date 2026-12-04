import * as React from "react";
import { Combobox } from "@/components/ui/combobox";

const options = [
  { value: "office", label: "สำนักงานใหญ่", description: "กรุงเทพมหานคร" },
  { value: "chiang-mai", label: "เชียงใหม่", description: "ภาคเหนือ" },
  { value: "khon-kaen", label: "ขอนแก่น", description: "ภาคตะวันออกเฉียงเหนือ" },
  { value: "phuket", label: "ภูเก็ต", description: "ภาคใต้" },
];

export default function ThaiDemo() {
  const [value, setValue] = React.useState<string | null>(null);

  return (
    <div className="max-w-72">
      <Combobox
        options={options}
        value={value}
        onChange={setValue}
        allowClear
        placeholder="เลือกสาขา"
        searchPlaceholder="ค้นหาสาขา"
        emptyText="ไม่พบรายการ"
      />
    </div>
  );
}
