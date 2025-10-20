import { CloseOutlined } from "@ant-design/icons";
import { useRef, useEffect, useState } from "react";

export default function PopConfirm({ message, onConfirm, onCancel, children,footer=true }:any) {
  const [visible, setVisible] = useState(false);
  const popRef = useRef<any>(null);



  // Handle outside click to close popup
  useEffect(() => {
    const handleClickOutside = (event:any) => {
      if (popRef.current && !popRef.current.contains(event.target)) {
        setVisible(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block cursor-pointer" ref={popRef}>
      {/* The trigger element */}
      <div onClick={() => setVisible((v) => !v)}>{children}</div>

      {/* The popup */}
      {visible && (
        <div className="absolute z-50 mt-2 right-0 bg-white border border-gray-200 rounded-lg shadow-lg p-4 min-w-[100px] w-fit animate-fadeIn">
            <div
            className={`absolute top-3 right-3 left-5 flex justify-end`}
          >
            <CloseOutlined onClick={()=>setVisible(false)} className="cursor-pointer" />
          </div>
          <p className="text-gray-700 mb-3 text-sm mt-4">{message}</p>
          <div className="flex justify-end gap-2" hidden={!footer}>
            <button
              onClick={() => {
                onCancel?.();
                setVisible(false);
              }}
              className="px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 rounded cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onConfirm();
                setVisible(false);
              }}
              className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded cursor-pointer"
            >
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
