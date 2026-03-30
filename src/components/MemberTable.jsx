const MemberTable = ({ members }) => {
  return (
    <div className="table-container">
      <div className="table-responsive">
        <table className="table table-hover ">
          <thead className="text-primary">
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Contact Number</th>
              <th>Email ID</th>
              <th>District</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id}>
                <td>
                  <span className="am-code">{member.code}</span>
                </td>
                <td>
                  <strong>{member.name}</strong>
                </td>
                <td>{member.phone}</td>
                <td>{member.email}</td>
                <td>{member.district}</td>
                <td className="address-cell" title={member.address}>
                  {member.address}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MemberTable;
