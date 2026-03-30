import { useState, useEffect } from 'react';
import Header from '../components/Header';
import FormInput from '../components/FormInput';
import FileUpload from '../components/FileUpload';
import SectionCard from '../components/SectionCard';
import { generateNextCode } from '../utils/helper';
import { membersData } from '../data/membersData';

const designations = [
  'Team Leader (TL)',
  'Marketing Manager (MM)',
  'Assistant Area Manager (AAM)',
  'Area Manager (AM)',
  'VR Associates (VRA)',
];

const districts = [
  'THIRUVANANTHAPURAM',
  'KOLLAM',
  'PATHANAMTHITTA',
  'ALAPPUZHA',
  'KOTTAYAM',
  'IDUKKI',
  'ERNAKULAM',
  'THRISSUR',
  'PALAKKAD',
  'MALAPPURAM',
  'KOZHIKODE',
  'WAYANAD',
  'KANNUR',
  'KASARAGOD',
];

const initialCreateForm = {
  designation: '',
  name: '',
  code: '',
  tlCode: '',
  mmCode: '',
  aamCode: '',
  amCode: '',
  phone: '',
  email: '',
  panCard: '',
  aadharCard: '',
  bankAccount: '',
  ifscCode: '',
  declaration: false,
};

const initialDeleteForm = {
  code: '',
  name: '',
  designation: '',
};

const initialUpdateForm = {
  code: '',
  name: '',
  designation: '',
  tlCode: '',
  mmCode: '',
  aamCode: '',
  amCode: '',
  phone: '',
  email: '',
  panCard: '',
  aadharCard: '',
  bankAccount: '',
  ifscCode: '',
  district: '',
  address: '',
  reason: '',
};

const TeamManagement = () => {
  const [activeSection, setActiveSection] = useState('create');
  const [createForm, setCreateForm] = useState(initialCreateForm);
  const [deleteForm, setDeleteForm] = useState(initialDeleteForm);
  const [updateForm, setUpdateForm] = useState(initialUpdateForm);
  const [files, setFiles] = useState({});
  const [members, setMembers] = useState(() => {
    const saved = localStorage.getItem('members');
    return saved ? JSON.parse(saved) : membersData;
  });

  const reportingMap = {
    AM: [],
    AAM: ['amCode'],
    TL: ['aamCode'],
    MM: ['tlCode'],
    VRA: ['mmCode'],
  };

  const getDesignationKey = (value) => {
    if (value.includes('AM') && !value.includes('AAM')) return 'AM';
    if (value.includes('AAM')) return 'AAM';
    if (value.includes('TL')) return 'TL';
    if (value.includes('MM')) return 'MM';
    if (value.includes('VRA')) return 'VRA';
    return '';
  };

  const selectedKey = getDesignationKey(createForm.designation);
  const visibleFields = reportingMap[selectedKey] || [];

  const handleSectionToggle = (sectionId) => {
    setActiveSection(activeSection === sectionId ? '' : sectionId);
  };

  const handleCreateChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCreateForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleDeleteChange = (e) => {
    const { name, value } = e.target;
    setDeleteForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateChange = (e) => {
    const { name, value } = e.target;
    setUpdateForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (name, file) => {
    setFiles((prev) => ({ ...prev, [name]: file }));
    console.log(`File uploaded for ${name}:`, file.name);
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    const newCode = generateNextCode(createForm.designation, members);

    const newMember = {
      id: members.length + 1,
      ...createForm,
      designation: getDesignationKey(createForm.designation),
      code: newCode,
    };

    setMembers((prev) => [...prev, newMember]);

    console.log('New Member:', newMember);
    console.log('Uploaded Files:', files);
    alert('Member created successfully!');
    setCreateForm(initialCreateForm);
    setFiles({});
  };

  const handleDeleteSubmit = (e) => {
    e.preventDefault();

    const designationKey = getDesignationKey(deleteForm.designation);

    const updatedMembers = members.filter(
      (member) =>
        !(
          member.code === deleteForm.code &&
          member.name.toLowerCase() === deleteForm.name.toLowerCase() &&
          member.designation === designationKey
        ),
    );

    if (updatedMembers.length === members.length) {
      alert('Member not found!');
      return;
    }

    setMembers(updatedMembers);

    alert('Member deleted successfully!');

    setDeleteForm(initialDeleteForm);
  };

  const handleUpdateSubmit = (e) => {
    e.preventDefault();

    const designationKey = getDesignationKey(updateForm.designation);

    let found = false;

    const updatedMembers = members.map((member) => {
      if (
        member.code === updateForm.code &&
        member.name.toLowerCase() === updateForm.name.toLowerCase() &&
        member.designation === designationKey
      ) {
        found = true;

        return {
          ...member,
          tlCode: updateForm.tlCode || member.tlCode,
          mmCode: updateForm.mmCode || member.mmCode,
          aamCode: updateForm.aamCode || member.aamCode,
          amCode: updateForm.amCode || member.amCode,
          phone: updateForm.phone || member.phone,
          email: updateForm.email || member.email,
          district: updateForm.district || member.district,
          address: updateForm.address || member.address,
          ifscCode: updateForm.ifscCode || member.ifscCode,
        };
      }

      return member;
    });

    if (!found) {
      alert('Member not found!');
      return;
    }

    setMembers(updatedMembers);

    alert('Member updated successfully!');

    setUpdateForm(initialUpdateForm);
    setFiles({});
  };

  const autoCode = generateNextCode(createForm.designation, members);

  useEffect(() => {
    localStorage.setItem('members', JSON.stringify(members));
  }, [members]);

  return (
    <>
      <Header
        title="Team Management"
        subtitle="Create, update, and manage team members"
      />

      <div className="page-content">
        {/* Create Member Section */}
        <SectionCard
          id="create"
          title="Create Member"
          icon="bi-person-plus-fill"
          isOpen={activeSection === 'create'}
          onToggle={handleSectionToggle}
          variant="primary"
        >
          <div className="alert alert-info d-flex align-items-center mb-4">
            <i className="bi bi-info-circle-fill me-2"></i>
            <span>
              Only image files (JPG, PNG, JPEG) are allowed. File size max 1MB.
            </span>
          </div>

          <form onSubmit={handleCreateSubmit}>
            {/* Personal Details */}
            <h6 className="form-section-title mb-3">Personal Details</h6>
            <div className="row">
              <div className="col-12 col-md-6 col-lg-4">
                <FormInput
                  type="select"
                  label="Designation"
                  name="designation"
                  value={createForm.designation}
                  onChange={handleCreateChange}
                  options={designations}
                  required
                />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <FormInput
                  label="Name"
                  name="name"
                  value={createForm.name}
                  onChange={handleCreateChange}
                  placeholder="Enter full name"
                  required
                />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <FormInput
                  label="Code"
                  name="code"
                  value={autoCode}
                  placeholder="Auto generated"
                  disabled
                />
              </div>
            </div>

            {/* Reporting Codes */}
            <h6 className="form-section-title mb-3 mt-4">
              Reporting Structure
            </h6>
            <div className="row">
              {visibleFields.includes('tlCode') && (
                <div className="col-12 col-md-6 col-lg-3">
                  <FormInput
                    label="TL Code"
                    name="tlCode"
                    value={createForm.tlCode}
                    onChange={handleCreateChange}
                    placeholder="Team Leader Code"
                  />
                </div>
              )}
              {visibleFields.includes('mmCode') && (
                <div className="col-12 col-md-6 col-lg-3">
                  <FormInput
                    label="MM Code"
                    name="mmCode"
                    value={createForm.mmCode}
                    onChange={handleCreateChange}
                    placeholder="Marketing Manager Code"
                  />
                </div>
              )}
              {visibleFields.includes('aamCode') && (
                <div className="col-12 col-md-6 col-lg-3">
                  <FormInput
                    label="AAM Code"
                    name="aamCode"
                    value={createForm.aamCode}
                    onChange={handleCreateChange}
                    placeholder="Asst. Area Manager Code"
                  />
                </div>
              )}
              {visibleFields.includes('amCode') && (
                <div className="col-12 col-md-6 col-lg-3">
                  <FormInput
                    label="AM Code"
                    name="amCode"
                    value={createForm.amCode}
                    onChange={handleCreateChange}
                    placeholder="Area Manager Code"
                  />
                </div>
              )}
            </div>

            {/* Contact Details */}
            <h6 className="form-section-title mb-3 mt-4">Contact Details</h6>
            <div className="row">
              <div className="col-12 col-md-6">
                <FormInput
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={createForm.phone}
                  onChange={handleCreateChange}
                  placeholder="Enter phone number"
                  required
                />
              </div>
              <div className="col-12 col-md-6">
                <FormInput
                  label="Email ID"
                  name="email"
                  type="email"
                  value={createForm.email}
                  onChange={handleCreateChange}
                  placeholder="Enter email address"
                  required
                />
              </div>
            </div>

            {/* Documents */}
            <h6 className="form-section-title mb-3 mt-4">Documents</h6>
            <div className="row">
              <div className="col-12 col-md-6 col-lg-4">
                <FileUpload
                  label="PAN Card"
                  name="panCard"
                  inputValue={createForm.panCard}
                  onInputChange={handleCreateChange}
                  onFileChange={handleFileChange}
                  required
                  uploaded={!!files.panCard}
                />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <FileUpload
                  label="Aadhar Card"
                  name="aadharCard"
                  inputValue={createForm.aadharCard}
                  onInputChange={handleCreateChange}
                  onFileChange={handleFileChange}
                  required
                  uploaded={!!files.aadharCard}
                />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <FileUpload
                  label="Bank Account Number"
                  name="bankAccount"
                  inputValue={createForm.bankAccount}
                  onInputChange={handleCreateChange}
                  onFileChange={handleFileChange}
                  required
                  uploaded={!!files.bankAccount}
                />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <FormInput
                  label="IFSC Code"
                  name="ifscCode"
                  value={createForm.ifscCode}
                  onChange={handleCreateChange}
                  placeholder="Enter IFSC code"
                  required
                />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <FileUpload
                  label="Application Form"
                  name="applicationForm"
                  showInput={false}
                  onFileChange={handleFileChange}
                  uploaded={!!files.applicationForm}
                />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <FileUpload
                  label="SSLC Certificate"
                  name="sslcCertificate"
                  showInput={false}
                  onFileChange={handleFileChange}
                  uploaded={!!files.sslcCertificate}
                />
              </div>
            </div>

            {/* Declaration */}
            <div className="form-check mt-4 mb-3">
              <input
                type="checkbox"
                className="form-check-input"
                id="declaration"
                name="declaration"
                checked={createForm.declaration}
                onChange={handleCreateChange}
                required
              />
              <label className="form-check-label" htmlFor="declaration">
                I hereby declare that all the information provided above is true
                and accurate to the best of my knowledge.
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={!createForm.declaration}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Create Member
            </button>
          </form>
        </SectionCard>

        {/* Delete Member Section */}
        <SectionCard
          id="delete"
          title="Delete Member"
          icon="bi-person-x-fill"
          isOpen={activeSection === 'delete'}
          onToggle={handleSectionToggle}
          variant="danger"
        >
          <form onSubmit={handleDeleteSubmit}>
            <div className="row align-items-end">
              <div className="col-12 col-md-6 col-lg-3">
                <FormInput
                  label="Code"
                  name="code"
                  value={deleteForm.code}
                  onChange={handleDeleteChange}
                  placeholder="Enter member code"
                  required
                />
              </div>
              <div className="col-12 col-md-6 col-lg-3">
                <FormInput
                  label="Name"
                  name="name"
                  value={deleteForm.name}
                  onChange={handleDeleteChange}
                  placeholder="Enter member name"
                  required
                />
              </div>
              <div className="col-12 col-md-6 col-lg-3">
                <FormInput
                  type="select"
                  label="Designation"
                  name="designation"
                  value={deleteForm.designation}
                  onChange={handleDeleteChange}
                  options={designations}
                  required
                />
              </div>
              <div className="col-12 col-md-6 col-lg-3 mb-3">
                <button type="submit" className="btn btn-danger  w-100">
                  <i className="bi bi-trash me-2"></i>
                  Delete Member
                </button>
              </div>
            </div>
          </form>
        </SectionCard>

        {/* Update Member Section */}
        <SectionCard
          id="update"
          title="Update Member"
          icon="bi-pencil-square"
          isOpen={activeSection === 'update'}
          onToggle={handleSectionToggle}
          variant="success"
        >
          <div className="alert alert-info d-flex align-items-center mb-4">
            <i className="bi bi-info-circle-fill me-2"></i>
            <span>
              To update the current details, type the changes and click Update.
            </span>
          </div>

          <form onSubmit={handleUpdateSubmit}>
            {/* Current Details */}
            <h6 className="form-section-title mb-3">Current Details</h6>
            <div className="row">
              <div className="col-12 col-md-4">
                <FormInput
                  label="Code"
                  name="code"
                  value={updateForm.code}
                  onChange={handleUpdateChange}
                  placeholder="Enter member code"
                  required
                />
              </div>
              <div className="col-12 col-md-4">
                <FormInput
                  label="Name"
                  name="name"
                  value={updateForm.name}
                  onChange={handleUpdateChange}
                  placeholder="Enter member name"
                  required
                />
              </div>
              <div className="col-12 col-md-4">
                <FormInput
                  type="select"
                  label="Designation"
                  name="designation"
                  value={updateForm.designation}
                  onChange={handleUpdateChange}
                  options={designations}
                  required
                />
              </div>
            </div>

            <hr className="my-4" />

            {/* Update Details */}
            <h6 className="form-section-title mb-3">Update Details</h6>

            {/* Reporting Codes */}
            <div className="row">
              <div className="col-12 col-md-6 col-lg-3">
                <FormInput
                  label="TL Code"
                  name="tlCode"
                  value={updateForm.tlCode}
                  onChange={handleUpdateChange}
                  placeholder="Team Leader Code"
                />
              </div>
              <div className="col-12 col-md-6 col-lg-3">
                <FormInput
                  label="MM Code"
                  name="mmCode"
                  value={updateForm.mmCode}
                  onChange={handleUpdateChange}
                  placeholder="Marketing Manager Code"
                />
              </div>
              <div className="col-12 col-md-6 col-lg-3">
                <FormInput
                  label="AAM Code"
                  name="aamCode"
                  value={updateForm.aamCode}
                  onChange={handleUpdateChange}
                  placeholder="Asst. Area Manager Code"
                />
              </div>
              <div className="col-12 col-md-6 col-lg-3">
                <FormInput
                  label="AM Code"
                  name="amCode"
                  value={updateForm.amCode}
                  onChange={handleUpdateChange}
                  placeholder="Area Manager Code"
                />
              </div>
            </div>

            {/* Contact Details */}
            <div className="row">
              <div className="col-12 col-md-6">
                <FormInput
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={updateForm.phone}
                  onChange={handleUpdateChange}
                  placeholder="Enter phone number"
                />
              </div>
              <div className="col-12 col-md-6">
                <FormInput
                  label="Email ID"
                  name="email"
                  type="email"
                  value={updateForm.email}
                  onChange={handleUpdateChange}
                  placeholder="Enter email address"
                />
              </div>
            </div>

            {/* Documents */}
            <div className="row">
              <div className="col-12 col-md-6 col-lg-4">
                <FileUpload
                  label="PAN Card"
                  name="updatePanCard"
                  inputValue={updateForm.panCard}
                  onInputChange={handleUpdateChange}
                  onFileChange={handleFileChange}
                />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <FileUpload
                  label="Aadhar Card"
                  name="updateAadharCard"
                  inputValue={updateForm.aadharCard}
                  onInputChange={handleUpdateChange}
                  onFileChange={handleFileChange}
                />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <FileUpload
                  label="Bank Account Number"
                  name="updateBankAccount"
                  inputValue={updateForm.bankAccount}
                  onInputChange={handleUpdateChange}
                  onFileChange={handleFileChange}
                />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <FormInput
                  label="IFSC Code"
                  name="ifscCode"
                  value={updateForm.ifscCode}
                  onChange={handleUpdateChange}
                  placeholder="Enter IFSC code"
                />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <FormInput
                  type="select"
                  label="District"
                  name="district"
                  value={updateForm.district}
                  onChange={handleUpdateChange}
                  options={districts}
                />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <FileUpload
                  label="SSLC Certificate"
                  name="updateSslcCertificate"
                  showInput={false}
                  onFileChange={handleFileChange}
                />
              </div>
            </div>

            {/* Address and Reason */}
            <div className="row no-wrap">
              <div className="col-12 col-md-6">
                <FormInput
                  type="textarea"
                  label="Address"
                  name="address"
                  value={updateForm.address}
                  onChange={handleUpdateChange}
                  placeholder="Enter full address"
                  rows={3}
                />
              </div>
              <div className="col-12 col-md-6">
                <FormInput
                  type="textarea"
                  label="Reason for Update"
                  name="reason"
                  value={updateForm.reason}
                  onChange={handleUpdateChange}
                  placeholder="Enter reason for update"
                  rows={3}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary">
              <i className="bi bi-check-circle me-2"></i>
              Update Member
            </button>
          </form>
        </SectionCard>
      </div>
    </>
  );
};

export default TeamManagement;
