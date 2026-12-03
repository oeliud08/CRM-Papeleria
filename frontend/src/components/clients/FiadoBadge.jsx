const FiadoBadge = ({ fiado }) => {
  if (fiado > 0) {
    return <span className="fiado-badge debt">${fiado}</span>;
  }
  return <span className="fiado-badge none">$0</span>;
};

export default FiadoBadge;
