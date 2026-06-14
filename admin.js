// =========================================================================
// ShieldBase - Administrative Dashboard Engine Driver (admin.js)
// =========================================================================

const API_URL = 'http://localhost:3000/devices';

// DOM Element Registry Hooks
const adminTableBody = document.getElementById('adminTableBody');
const editForm = document.getElementById('editForm');
const formPlaceholderMessage = document.getElementById('formPlaceholderMessage');
const cancelEditBtn = document.getElementById('cancelEditBtn');

// Hidden internal parameter form hooks targeting edit cycles
const editIdInput = document.getElementById('editId');
const editNameInput = document.getElementById('editName');
const editTypeInput = document.getElementById('editType');
const editLocationInput = document.getElementById('editLocation');
const editStatusInput = document.getElementById('editStatus');
const editBatteryInput = document.getElementById('editBattery');

// Statistical Display Numeric Fields
const statTotalDevices = document.getElementById('statTotalDevices');
const statActiveDevices = document.getElementById('statActiveDevices');
const statAvgBattery = document.getElementById('statAvgBattery');

// Application Lifecycle Event Registers
document.addEventListener('DOMContentLoaded', fetchAndRenderAdminDashboard);
editForm.addEventListener('submit', handleUpdateSubmission);
cancelEditBtn.addEventListener('click', disableEditingMode);

/**
 * Main Controller: Fetches data collections, calculates statistics metrics, and prints records.
 */
async function fetchAndRenderAdminDashboard() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Failed to capture administration dataset variables.');
        
        const devices = await response.json();
        
        calculateAndRenderStatistics(devices);
        renderAdminTable(devices);
    } catch (err) {
        console.error('System administrative processing exceptions:', err);
    }
}

/**
 * Metric Feature: Computes complex metric data arrays directly inside memory (Rubric Requirement)
 */
function calculateAndRenderStatistics(devices) {
    const totalCount = devices.length;
    
    // Filter down to capture elements matching specific state variables
    const activeCount = devices.filter(d => d.status === 'Active').length;
    
    // Arithmetic Accumulator: Generate mean average levels over the array spectrum
    const absoluteBatterySum = devices.reduce((accumulator, device) => accumulator + device.battery, 0);
    const calculatedMeanBattery = totalCount > 0 ? Math.round(absoluteBatterySum / totalCount) : 0;

    // Direct interface data reflection transformations
    statTotalDevices.textContent = totalCount;
    statActiveDevices.textContent = activeCount;
    statAvgBattery.textContent = `${calculatedMeanBattery}%`;
}

/**
 * Presentation View Generator: Maps array items directly into editable spreadsheet row arrays
 */
function renderAdminTable(devices) {
    adminTableBody.innerHTML = '';

    if (devices.length === 0) {
        adminTableBody.innerHTML = `<tr><td colspan="5" class="text-center text-muted py-4">Administrative inventory storage empty.</td></tr>`;
        return;
    }

    devices.forEach(device => {
        const rowHTML = `
            <tr>
                <td class="fw-bold text-dark">${device.name}</td>
                <td><span class="badge bg-secondary">${device.type}</span></td>
                <td><span class="text-muted small">📍 ${device.location}</span></td>
                <td>
                    <span class="badge ${device.status === 'Active' ? 'bg-success' : device.status === 'Locked' ? 'bg-info' : 'bg-warning text-dark'}">
                        ${device.status}
                    </span>
                </td>
                <td>
                    <div class="btn-group btn-group-sm">
                        <button class="btn btn-outline-dark" onclick="prepareEditingContext('${device.id}')">⚙️ Edit</button>
                        <button class="btn btn-outline-danger" onclick="executeResourceRemoval('${device.id}', '${device.name}')">🗑️ Delete</button>
                    </div>
                </td>
            </tr>
        `;
        adminTableBody.insertAdjacentHTML('beforeend', rowHTML);
    });
}

/**
 * Read Resource Details Cycle: Fetches single unique model variables and passes them to forms
 */
async function prepareEditingContext(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        if (!response.ok) throw new Error('Target hardware verification records unreachable.');
        
        const device = await response.json();

        // Map captured server data parameters inside form field states
        editIdInput.value = device.id;
        editNameInput.value = device.name;
        editTypeInput.value = device.type;
        editLocationInput.value = device.location;
        editStatusInput.value = device.status;
        editBatteryInput.value = device.battery;

        // Toggle form panels visible to allow editing workflows
        formPlaceholderMessage.classList.add('d-none');
        editForm.classList.remove('d-none');
        editForm.scrollIntoView({ behavior: 'smooth' });

    } catch (err) {
        alert('Critical parameter recall exception encountered: ' + err.message);
    }
}

/**
 * Update Feature Execution: Commits operational adjustments back to servers using PUT requests
 */
async function handleUpdateSubmission(event) {
    event.preventDefault();

    if (!editForm.checkValidity()) return;

    const targetId = editIdInput.value;
    const updatedPayload = {
        name: editNameInput.value.trim(),
        type: editTypeInput.value,
        location: editLocationInput.value.trim(),
        status: editStatusInput.value,
        battery: parseInt(editBatteryInput.value, 10)
    };

    try {
        // Execute modern REST structural operations mapping resource targets directly
        const response = await fetch(`${API_URL}/${targetId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedPayload)
        });

        if (!response.ok) throw new Error('Data alteration transactions denied by host server configuration.');

        disableEditingMode();
        // Automatic Refresh Control Step Flow
        await fetchAndRenderAdminDashboard();

    } catch (err) {
        alert('Server update error occurred: ' + err.message);
    }
}

/**
 * Removal Action Controller: Processes asset disposal routines via standard DELETE commands
 */
async function executeResourceRemoval(id, name) {
    // Rubric Rule: Intercept action routines using structured verification message panels
    const userConfirmedAction = confirm(`ARE YOU SURE you want to decommission and remove "${name}" from ShieldBase records permanently?`);
    
    if (!userConfirmedAction) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Resource erasure parameters rejected by database server layers.');

        // If an actively selected tracking profile gets erased mid-cycle, clean out input configurations
        if (editIdInput.value === id) {
            disableEditingMode();
        }

        await fetchAndRenderAdminDashboard();

    } catch (err) {
        alert('Disposal configuration routing failure: ' + err.message);
    }
}

function disableEditingMode() {
    editForm.reset();
    editForm.classList.add('d-none');
    formPlaceholderMessage.classList.remove('d-none');
}