import React, { useState } from 'react';
import ShoeOrder from './ShoeOrder';

interface PatientDetailsModalProps {
    onClose: () => void;
}

type TabType = 'patient' | 'shoe' | 'compression';

const PatientDetailsModal: React.FC<PatientDetailsModalProps> = ({ onClose }) => {
    const [activeTab, setActiveTab] = useState<TabType>('patient');
    const [showShoeOrderModal, setShowShoeOrderModal] = useState(false);
    const [showSSN, setShowSSN] = useState(false);
    const [showActionsMenu, setShowActionsMenu] = useState(false);
    const [pecosChecked, setPecosChecked] = useState(false);
    
    // Form states for Shoe Order
    const [shoeForm, setShoeForm] = useState({
        diagnosis: '',
        qualifying: '',
        leftFoot: '',
        rightFoot: '',
        abnormal: '',
        shoeSelection: '',
        insertType: '',
        toeFiller: '',
        accommodations: '',
        acknowledgement: false,
    });

    // Form states for Compression
    const [compressionForm, setCompressionForm] = useState({
        dxCode: '',
        product: '',
        side: '',
        quantity: '',
        acknowledgement: true,
    });

    const handleActionClick = (action: string) => {
        console.log('Action:', action);
        setShowActionsMenu(false);
    };

    const handleShoeFormChange = (field: string, value: any) => {
        setShoeForm(prev => ({ ...prev, [field]: value }));
    };

    const handleCompressionFormChange = (field: string, value: any) => {
        setCompressionForm(prev => ({ ...prev, [field]: value }));
    };

    const handleShoeSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Shoe form submitted:', shoeForm);
    };

    const handleCompressionSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Compression form submitted:', compressionForm);
    };

    return (
        <div className="patient-details-modal">
            {/* Modal Header */}
            <div className="modal-header">
                <div className="modal-header-top">
                    <div className="modal-title">Patient Details</div>
                    <button 
                        className="modal-close" 
                        onClick={onClose}
                        aria-label="Close modal"
                    >
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <div className="modal-header-bottom">
                    <div className="modal-left-group">
                        <div className="modal-patient-name">Nick Holroyd</div>
                        <div className="modal-divider-v">|</div>
                        <div className="modal-progress-row">
                            <div style={{ fontWeight: 500, color: 'var(--muted)' }}>Order Progress:</div>
                            <div className="modal-dots">
                                <span className="modal-dot modal-dot--active"></span>
                                <span className="modal-dot modal-dot--active"></span>
                                <span className="modal-dot"></span>
                                <span className="modal-dot"></span>
                                <span className="modal-dot"></span>
                                <span className="modal-dot"></span>
                            </div>
                        </div>
                        <div className="modal-divider-v">|</div>
                        <button 
                            className="modal-btn primary"
                            onClick={() => setShowShoeOrderModal(true)}
                        >
                            Order Shoes
                        </button>
                    </div>

                    <div className="modal-actions-wrapper">
                        <button 
                            className="modal-btn actions"
                            onClick={() => setShowActionsMenu(!showActionsMenu)}
                        >
                            <span>Actions</span>
                            <i className="fa-solid fa-caret-down"></i>
                        </button>
                        {showActionsMenu && (
                            <div className="modal-actions-card">
                                <button 
                                    className="modal-action-item"
                                    onClick={() => handleActionClick('upload')}
                                >
                                    <i className="fa-solid fa-upload"></i>Upload Forms/Manage Documents
                                </button>
                                <button 
                                    className="modal-action-item"
                                    onClick={() => handleActionClick('print')}
                                >
                                    <i className="fa-solid fa-print"></i>Print Documents
                                </button>
                                <button 
                                    className="modal-action-item"
                                    onClick={() => handleActionClick('notes')}
                                >
                                    <i className="fa-solid fa-note-sticky"></i>View Notes
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="tab-buttons">
                <button 
                    className={`tab-btn ${activeTab === 'patient' ? 'active' : ''}`}
                    onClick={() => setActiveTab('patient')}
                >
                    Patient Details
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'shoe' ? 'active' : ''}`}
                    onClick={() => setActiveTab('shoe')}
                >
                    Shoe Order
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'compression' ? 'active' : ''}`}
                    onClick={() => setActiveTab('compression')}
                >
                    Compression
                </button>
            </div>

            {/* Tab Contents */}
            <div className="modal-content">
                {/* Patient Details Tab */}
                {activeTab === 'patient' && (
                    <div className="tab-content active">
                        <div className="modal-cards-grid">
                        {/* Primary Physician */}
                        <div className="modal-card">
                            <div className="modal-card-title">Primary Physician</div>
                            <div className="modal-row">
                                <div className="modal-label">Name</div>
                                <div className="modal-value">Edward Alquero, MD | Family Medicine</div>
                            </div>
                            <div className="modal-row bg">
                                <div className="modal-label">Phone</div>
                                <div className="modal-value">(112) 233-4455</div>
                            </div>
                            <div className="modal-row">
                                <div className="modal-label">Address</div>
                                <div className="modal-value">1818 S Australian Ave<br />West Palm Beach, FL 33409</div>
                            </div>
                            <div className="modal-row bg">
                                <div className="modal-label">NPI</div>
                                <div className="modal-value">1122334455</div>
                            </div>
                            <div className="modal-row">
                                <div className="modal-label">PECOS</div>
                                <div className="modal-two-col">
                                    <div className="modal-value">Pecos Enrolled?</div>
                                    <div 
                                        className="modal-check" 
                                        onClick={() => setPecosChecked(!pecosChecked)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <i className={`fa-${pecosChecked ? 'solid' : 'regular'} fa-square`}></i>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Insurance Info */}
                        <div className="modal-card">
                            <div className="modal-card-title">Insurance Info</div>
                            <div className="modal-row">
                                <div className="modal-label">Primary</div>
                                <div>
                                    <div className="modal-value">United Healthcare</div>
                                    <div className="modal-value">(112) 233-4455</div>
                                    <div className="modal-value">Policy #MTN967342791</div>
                                    <div className="modal-value">07/01/2018 - 12/31/2024</div>
                                </div>
                            </div>
                            <div className="modal-row bg">
                                <div className="modal-label">Secondary</div>
                                <div>
                                    <div className="modal-value">United Healthcare</div>
                                    <div className="modal-value">(112) 233-4455</div>
                                    <div className="modal-value">Policy #MTN967342791</div>
                                    <div className="modal-value">07/01/2018 - 12/31/2024</div>
                                </div>
                            </div>
                        </div>

                        {/* Primary Information */}
                        <div className="modal-card">
                            <div className="modal-card-title">Primary Information</div>
                            <div className="modal-row">
                                <div className="modal-label">Name</div>
                                <div className="modal-value">Nick Holroyd</div>
                            </div>
                            <div className="modal-row bg">
                                <div className="modal-label">Address</div>
                                <div className="modal-value">65 Pin Oak Dr.<br />Scituate, MA 02066</div>
                            </div>
                            <div className="modal-row">
                                <div className="modal-label">Language</div>
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <img 
                                        src="https://flagcdn.com/us.svg" 
                                        width="24" 
                                        height="16" 
                                        style={{ marginRight: 8, borderRadius: 3 }}
                                        alt="US Flag"
                                    />
                                    <div className="modal-value">English</div>
                                </div>
                            </div>
                            <div className="modal-row bg">
                                <div className="modal-label">Phone</div>
                                <div className="modal-value">512-557-5646</div>
                            </div>
                            <div className="modal-row">
                                <div className="modal-label">Alternate Phone</div>
                                <div className="modal-value">512-557-5646</div>
                            </div>
                            <div className="modal-row bg">
                                <div className="modal-label">DOB</div>
                                <div className="modal-value">02 / 25 / 1982</div>
                            </div>
                            <div className="modal-row">
                                <div className="modal-label">Social Security</div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <div className="modal-value">{showSSN ? '123 - 45 - 6789' : '*** - ** - 6789'}</div>
                                    <button
                                        style={{ color: 'var(--muted)', cursor: 'pointer', background: 'none', border: 'none' }}
                                        onClick={() => setShowSSN(!showSSN)}
                                        aria-label="Toggle SSN visibility"
                                    >
                                        <i className={`fa-solid fa-eye${showSSN ? '' : '-slash'}`}></i>
                                    </button>
                                </div>
                            </div>
                            <div className="modal-row bg">
                                <div className="modal-label">Email</div>
                                <div className="modal-value">nickholroyd@gmail.com</div>
                            </div>
                        </div>
                        </div>
                    </div>
                )}

                {/* Shoe Order Tab */}
                {activeTab === 'shoe' && (
                    <div className="tab-content active">
                        <div className="info-box">
                            <i className="fa-solid fa-circle-info"></i>
                            To select a toe filler: Please check "history of partial or complete amputation of the foot" as a qualifying condition, and A5514 / Custom Inserts
                        </div>

                        <form onSubmit={handleShoeSubmit}>
                            <div className="form-grid">
                                <div className="form-section">
                                    <h3>Diagnosis</h3>
                                    <div className="form-group">
                                        <label htmlFor="diagnosis">Diagnosis</label>
                                        <select 
                                            id="diagnosis"
                                            value={shoeForm.diagnosis}
                                            onChange={(e) => handleShoeFormChange('diagnosis', e.target.value)}
                                        >
                                            <option value="">Select</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="qualifying">Qualifying Conditions</label>
                                        <select 
                                            id="qualifying"
                                            value={shoeForm.qualifying}
                                            onChange={(e) => handleShoeFormChange('qualifying', e.target.value)}
                                        >
                                            <option value="">Select</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-section">
                                    <h3>Qualifying Conditions</h3>
                                    <div className="form-group">
                                        <label htmlFor="leftFoot">Left Foot Ailments</label>
                                        <select 
                                            id="leftFoot"
                                            value={shoeForm.leftFoot}
                                            onChange={(e) => handleShoeFormChange('leftFoot', e.target.value)}
                                        >
                                            <option value="">Select</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="rightFoot">Right Foot Ailments</label>
                                        <select 
                                            id="rightFoot"
                                            value={shoeForm.rightFoot}
                                            onChange={(e) => handleShoeFormChange('rightFoot', e.target.value)}
                                        >
                                            <option value="">Select</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="abnormal">Abnormal Foot Characteristics</label>
                                        <select 
                                            id="abnormal"
                                            value={shoeForm.abnormal}
                                            onChange={(e) => handleShoeFormChange('abnormal', e.target.value)}
                                        >
                                            <option value="">Select</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-section">
                                    <h3>Order Details</h3>
                                    <div className="form-group">
                                        <label htmlFor="shoeSelection">Shoe Selection</label>
                                        <select 
                                            id="shoeSelection"
                                            value={shoeForm.shoeSelection}
                                            onChange={(e) => handleShoeFormChange('shoeSelection', e.target.value)}
                                        >
                                            <option value="">Select</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="insertType">Select Insert Type</label>
                                        <select 
                                            id="insertType"
                                            value={shoeForm.insertType}
                                            onChange={(e) => handleShoeFormChange('insertType', e.target.value)}
                                        >
                                            <option value="">Select</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="toeFiller">Toe Filler</label>
                                        <select 
                                            id="toeFiller"
                                            value={shoeForm.toeFiller}
                                            onChange={(e) => handleShoeFormChange('toeFiller', e.target.value)}
                                        >
                                            <option value="">Select</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="form-section" style={{ marginTop: 20 }}>
                                <h3>Additional Shoe / Insert Accommodations</h3>
                                <div className="form-group">
                                    <textarea 
                                        placeholder="Add any additional details (optional)"
                                        value={shoeForm.accommodations}
                                        onChange={(e) => handleShoeFormChange('accommodations', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="acknowledge">
                                <input 
                                    type="checkbox" 
                                    id="ack"
                                    checked={shoeForm.acknowledgement}
                                    onChange={(e) => handleShoeFormChange('acknowledgement', e.target.checked)}
                                />
                                <label htmlFor="ack">Acknowledgement Statement: This patient needs special shoes (depth or custom-molded shoes) because of his/her diabetes.</label>
                            </div>

                            <div className="submit-btn">
                                <button type="submit">Submit Form</button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Compression Tab */}
                {activeTab === 'compression' && (
                    <div className="tab-content active">
                        <div className="compression-container">
                            <h3 className="compression-title">Compression Prescription</h3>
                            <p className="compression-subtitle">Nick Holroyd (1223)</p>

                            <form onSubmit={handleCompressionSubmit}>
                                <div className="compression-inner">
                                    <div className="compression-card">
                                        <strong>Prescription Details</strong>
                                        <div className="compression-form-group">
                                            <label htmlFor="compression-dx">Diagnosis Code</label>
                                            <select 
                                                id="compression-dx"
                                                value={compressionForm.dxCode}
                                                onChange={(e) => handleCompressionFormChange('dxCode', e.target.value)}
                                            >
                                                <option value="">Select DX Code</option>
                                                <option value="DX001">DX001</option>
                                                <option value="DX002">DX002</option>
                                                <option value="DX003">DX003</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="compression-card">
                                        <strong>Product Details</strong>
                                        <div className="compression-form-group">
                                            <label htmlFor="compression-product">Product</label>
                                            <select 
                                                id="compression-product"
                                                value={compressionForm.product}
                                                onChange={(e) => handleCompressionFormChange('product', e.target.value)}
                                            >
                                                <option value="">Select Product</option>
                                                <option value="sleeve">Compression Sleeve</option>
                                                <option value="stocking">Compression Stocking</option>
                                            </select>
                                        </div>
                                        <div className="compression-form-group">
                                            <label htmlFor="compression-side">Side of Body</label>
                                            <select 
                                                id="compression-side"
                                                value={compressionForm.side}
                                                onChange={(e) => handleCompressionFormChange('side', e.target.value)}
                                            >
                                                <option value="">Select</option>
                                                <option value="left">Left</option>
                                                <option value="right">Right</option>
                                                <option value="both">Both</option>
                                            </select>
                                        </div>
                                        <div className="compression-form-group">
                                            <label htmlFor="compression-quantity">Quantity</label>
                                            <select 
                                                id="compression-quantity"
                                                value={compressionForm.quantity}
                                                onChange={(e) => handleCompressionFormChange('quantity', e.target.value)}
                                            >
                                                <option value="">Select</option>
                                                <option value="1">1</option>
                                                <option value="2">2</option>
                                                <option value="3">3</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="compression-ack">
                                        <input 
                                            type="checkbox" 
                                            id="compression-ack"
                                            checked={compressionForm.acknowledgement}
                                            onChange={(e) => handleCompressionFormChange('acknowledgement', e.target.checked)}
                                        />
                                        <label htmlFor="compression-ack">I am ordering compression for the patient to help with lymphedema.</label>
                                    </div>

                                    <div className="compression-submit">
                                        <button type="submit">Submit Form</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>

            {/* Shoe Order Modal Overlay */}
            {showShoeOrderModal && (
                <div className="shoe-order-overlay">
                    <div className="shoe-order-modal-container">
                        <ShoeOrder 
                            isModal={true}
                            onClose={() => setShowShoeOrderModal(false)}
                            onSelectShoe={(shoe) => {
                                console.log('Selected shoe:', shoe);
                                setShowShoeOrderModal(false);
                            }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default PatientDetailsModal;
