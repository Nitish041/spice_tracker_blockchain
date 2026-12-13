/**
 * StatusBadge — pill badge for verification and supply-chain status.
 * Accepts either verified (bool) or status (string) prop.
 */
function StatusBadge({ verified, status, text }) {
  // If a string status is passed, derive badge class from it
  if (status) {
    const map = {
      created:   { cls: "badge badge-created",   label: "Created"         },
      processed: { cls: "badge badge-processed", label: "Quality Approved" },
      shipped:   { cls: "badge badge-transit",   label: "In-Transit"       },
      delivered: { cls: "badge badge-delivered", label: "Delivered"        },
    };
    const { cls, label } = map[status] || { cls: "badge badge-neutral", label: status };
    return <span className={cls}>{text || label}</span>;
  }

  // Boolean verification mode
  return (
    <span className={`badge ${verified ? "badge-verified" : "badge-failed"}`}>
      {text || (verified ? "Verified" : "Not Verified")}
    </span>
  );
}

export default StatusBadge;
