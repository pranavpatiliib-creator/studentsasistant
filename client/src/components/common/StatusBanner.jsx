const classMap = {
  info: 'status-banner info',
  success: 'status-banner success',
  error: 'status-banner error',
};

function StatusBanner({ type = 'info', message }) {
  if (!message) return null;

  return <p className={classMap[type] || classMap.info}>{message}</p>;
}

export default StatusBanner;
