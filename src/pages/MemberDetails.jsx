import Header from '../components/Header';
import MemberTable from '../components/MemberTable';
import MemberCard from '../components/MemberCard';
import { membersData } from '../data/membersData';
import { useState, useEffect } from 'react';

const ITEMS_PER_PAGE = 10;

const MemberDetails = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDesignation, setSelectedDesignation] = useState('ALL');

  const [members, setMembers] = useState(() => {
    const saved = localStorage.getItem('members');
    return saved ? JSON.parse(saved) : membersData;
  });

  const designations = ['ALL', 'AM', 'AAM', 'TL', 'MM', 'VRA'];

  const filteredMembers =
    selectedDesignation === 'ALL'
      ? members
      : members.filter((member) => member.designation === selectedDesignation);

  const totalPages = Math.ceil(filteredMembers.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  const currentMembers = filteredMembers.slice(startIndex, endIndex);

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handleFilterChange = (designation) => {
    setSelectedDesignation(designation);
    setCurrentPage(1);
  };

  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('members');
      if (saved) setMembers(JSON.parse(saved));
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <>
      <Header
        title="Member Details"
        subtitle="View and manage all registered members"
      />

      <div className="page-content">
        {/* Designation  Filter*/}

        <div className="designation-filter">
          {designations.map((des) => (
            <button
              key={des}
              onClick={() => handleFilterChange(des)}
              className={selectedDesignation === des ? 'active' : ''}
            >
              {des}
            </button>
          ))}
        </div>

        {/* Desktop Table View */}
        <MemberTable members={currentMembers} />

        {/* Mobile Card View */}
        <div className="member-cards">
          {currentMembers.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="pagination">
          <button onClick={handlePrev} disabled={currentPage === 1}>
            Prev
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button onClick={handleNext} disabled={currentPage === totalPages}>
            Next
          </button>
        </div>
      </div>
    </>
  );
};

export default MemberDetails;
