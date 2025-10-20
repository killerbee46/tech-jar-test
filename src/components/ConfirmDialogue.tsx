import { CloseOutlined } from "@ant-design/icons";
import { useSearchParams } from "react-router-dom";

export default function ConfirmDialog({
  message,
  onConfirm,
  icon,
  confirmButton,
  footer = true,
  title = null,
  modalType,
}: any) {
  const [searchParams, setSearchParams] = useSearchParams();
  const modalOpen = searchParams.get(modalType);
  const switchConfirm = () => {
    if (searchParams.get(modalType)) {
      searchParams.delete(modalType);
    } else {
      searchParams.set(modalType, modalOpen === "true" ? "false" : "true");
    }
    setSearchParams(searchParams);
  };
  return (
    <div>
      <div
        hidden={!modalOpen}
        className="fixed inset-0 flex items-center justify-center bg-black/40"
      >
        <div className="bg-white rounded-2xl shadow-lg p-6 w-90 text-center relative">
          <div
            className={`absolute top-3 right-3 left-5 flex ${
              title ? "justify-between" : "justify-end"
            }`}
          >
            <div className="text-lg font-semibold">{!!title && title}</div>
            <CloseOutlined onClick={switchConfirm} className="cursor-pointer" />
          </div>
          <p className="font-medium mb-5 pt-3">{message}</p>
          <div className="flex justify-center gap-4" hidden={!footer}>
            <button
              onClick={switchConfirm}
              className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400 transition cursor-pointer"
            >
              Cancel
            </button>
            <div onClick={onConfirm} className={`cursor-pointer`}>
              {confirmButton}
            </div>
          </div>
        </div>
      </div>
      <div onClick={switchConfirm} className="cursor-pointer">
        {icon}
      </div>
    </div>
  );
}
