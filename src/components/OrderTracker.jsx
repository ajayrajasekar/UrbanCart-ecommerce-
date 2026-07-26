import { FiCheck, FiPackage, FiTruck, FiHome, FiXCircle } from "react-icons/fi";

const STEPS = [
  { key: "Processing", label: "Processing", icon: FiPackage },
  { key: "Shipped", label: "Shipped", icon: FiTruck },
  { key: "Delivered", label: "Delivered", icon: FiHome },
];

const OrderTracker = ({ status, statusHistory = [] }) => {
  if (status === "Cancelled") {
    return (
      <div className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-3 rounded-lg text-sm font-medium">
        <FiXCircle /> This order was cancelled
      </div>
    );
  }

  const currentIndex = STEPS.findIndex((s) => s.key === status);

  const timeFor = (stepKey) => {
    const entry = [...statusHistory].reverse().find((h) => h.status === stepKey);
    return entry ? new Date(entry.at).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : null;
  };

  return (
    <div className="flex items-center w-full py-4">
      {STEPS.map((step, idx) => {
        const isDone = idx <= currentIndex;
        const isCurrent = idx === currentIndex;
        const Icon = step.icon;

        return (
          <div key={step.key} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div
                className={`h-10 w-10 rounded-full flex items-center justify-center border-2 transition
                  ${
                    isDone
                      ? "bg-accent border-accent text-white"
                      : "bg-white border-gray-300 text-gray-300"
                  } ${isCurrent ? "ring-4 ring-orange-100" : ""}`}
              >
                {isDone && !isCurrent ? <FiCheck /> : <Icon size={16} />}
              </div>
              <p className={`text-xs mt-2 font-medium ${isDone ? "text-gray-900" : "text-gray-400"}`}>
                {step.label}
              </p>
              {timeFor(step.key) && <p className="text-[10px] text-gray-400">{timeFor(step.key)}</p>}
            </div>

            {idx < STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 mx-2 ${idx < currentIndex ? "bg-accent" : "bg-gray-200"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default OrderTracker;
