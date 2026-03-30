const MemberCard = ({ member }) => {
  return (
    <div className="member-card">
      <div className="member-card-header">
        <h5 className="member-card-name">{member.name}</h5>
        <span className="am-code">{member.code}</span>
      </div>
      <div className="member-card-body">
        <div className="member-card-item">
          <i className="bi bi-telephone-fill"></i>
          <span>
            <a
              href={`tel:${member.phone}`}
              className="text-decoration-none text-dark"
            >
              {member.phone}
            </a>
          </span>
        </div>
        <div className="member-card-item">
          <i className="bi bi-envelope-fill"></i>
          <span>
            <a
              href={`mailto:${member.email}`}
              className="text-decoration-none text-dark"
            >
              {member.email}
            </a>
          </span>
        </div>
        <div className="member-card-item">
          <i className="bi bi-geo-fill"></i>
          <span>{member.district}</span>
        </div>
        <div className="member-card-item address">
          <i className="bi bi-pin-map-fill"></i>
          <span>{member.address}</span>
        </div>
      </div>
    </div>
  );
};

export default MemberCard;
