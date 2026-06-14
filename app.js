// =========================================================================
// ShieldBase - User Dashboard JavaScript Driver (app.js)
// =========================================================================

// System API Routing Configuration Address Constants
const API_URL = 'http://localhost:3000/devices';

// Client Workspace DOM Element Anchor Hooks 
const deviceContainer = document.getElementById('deviceContainer');
const deviceFilter = document.getElementById('deviceFilter');
const incidentForm = document.getElementById('incidentForm');
const loadingState = document.getElementById('loadingState');
const errorState = document.getElementById('errorState');

// Wire Application Lifecycle Action Handlers
document.addEventListener('DOMContentLoaded', fetchAndRenderDevices);
deviceFilter.addEventListener('change', fetchAndRenderDevices);
incidentForm.addEventListener('submit', handleFormSubmission);

/**
 * REST Execution Phase: Reads collection indices from host server arrays (GET Request)
 */
async function fetchAndRenderDevices() {
    // Revert visual placeholder interfaces back to execution defaults
    toggleLoadingIndicator(true);
    toggleErrorFeedback(false);
    deviceContainer.innerHTML = '';

    try {
        // Core Connection Cycle using Async Network Processing
        const serverPayloadStream = await fetch(API_URL);
        
        // Rubric Gatekeeper: Intercept network errors safely prior to data transformation 
        if (!serverPayloadStream.ok) {
            throw new Error(`Data access query failure error exception. Status returned: ${serverPayloadStream.status}`);
        }

        // Translate binary data payloads into standard structural arrays
        const targetedDevicesArray = await serverPayloadStream.json();
        
        // Compute structural categorical collection sorting criteria conditions
        const activeFilterToken = deviceFilter.value;
        const processedFilteringResults = targetedDevicesArray.filter(hardwareItem => {
            return activeFilterToken === 'All' || hardwareItem.type === activeFilterToken;
        });

        // Map arrays directly into the UI layer layout vectors
        if (processedFilteringResults.length === 0) {
            deviceContainer.innerHTML = `<p class="text-muted text-center w-100 py-5">No operational security apparatus systems match sorting criteria parameters.</p>`;
        } else {
            processedFilteringResults.forEach(matchedHardware => {
                const structuralCardHTML = generateHardwareCardMarkup(matchedHardware);
                deviceContainer.insertAdjacentHTML('beforeend', structuralCardHTML);
            });
        }

    } catch (networkCallException) {
        // Toggle system layout visibility to indicate system connection drops
        toggleErrorFeedback(true);
    } finally {
        // Terminate data stream waiting spinners safely
        toggleLoadingIndicator(false);
    }
}

/**
 * Form Interceptor Phase: Evaluates inputs and runs data insertions via POST Requests
 */
async function handleFormSubmission(formSubmitEvent) {
    // Restrain system browsers from forcing absolute window reloading cycles
    formSubmitEvent.preventDefault();

    // Trigger visual Bootstrap validation alerts over form control vectors
    incidentForm.classList.add('was-validated');

    // Terminate code threads early if baseline form fields violate constraints
    if (!incidentForm.checkValidity()) {
        return;
    }

    // Accumulate validated input field variables into pristine structural data transfer models
    const structuredFormPayload = {
        name: document.getElementById('inputName').value.trim(),
        type: document.getElementById('inputType').value,
        location: document.getElementById('inputLocation').value.trim(),
        status: document.getElementById('inputStatus').value,
        battery: parseInt(document.getElementById('inputBattery').value, 10)
    };

    try {
        toggleLoadingIndicator(true);

        // Disconnect resource generation packages using stringified text buffers via HTTP POST
        const networkSubmissionStream = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(structuredFormPayload)
        });

        if (!networkSubmissionStream.ok) {
            throw new Error('Host server execution pipelines refused asset generation logs.');
        }

        // Clean out values from all text fields safely
        incidentForm.reset();
        incidentForm.classList.remove('was-validated');

        // Automatic Re-render Flow Constraint execution checkmark
        await fetchAndRenderDevices();

    } catch (dataInsertionException) {
        toggleErrorFeedback(true);
    } finally {
        toggleLoadingIndicator(false);
    }
}

/**
 * Auxiliary Generator: Assembles highly-responsive Cyberpunk template card code components
 */
function generateHardwareCardMarkup(hardwareItem) {
    let contextualBadgeColorModifier = 'bg-success';
    if (hardwareItem.status === 'Locked') contextualBadgeColorModifier = 'bg-info';
    if (hardwareItem.status === 'Maintenance') contextualBadgeColorModifier = 'bg-warning text-dark';

    return `
        <div class="col">
            <div class="card h-100 shadow-sm bg-transparent">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <h6 class="card-title fw-bold text-white mb-0">${hardwareItem.name}</h6>
                        <span class="badge ${contextualBadgeColorModifier}">${hardwareItem.status}</span>
                    </div>
                    <p class="small mb-3" style="color: #8a94b5;">📍 Zone Cluster: ${hardwareItem.location}</p>
                    <div class="d-flex justify-content-between align-items-center pt-2" style="border-top: 1px solid rgba(255,255,255,0.08);">
                        <span class="badge bg-secondary text-white-50" style="background-color: rgba(255,255,255,0.08) !important;">${hardwareItem.type}</span>
                        <small style="color: #00f2fe;">⚡ ${hardwareItem.battery}% Charge</small>
                    </div>
                </div>
            </div>
        </div>
    `;
}

/**
 * Global State Toggle Operations Modules
 */
function toggleLoadingIndicator(displayStateActive) {
    if (displayStateActive) loadingState.classList.remove('d-none');
    else loadingState.classList.add('d-none');
}

function toggleErrorFeedback(displayStateActive) {
    if (displayStateActive) errorState.classList.remove('d-none');
    else errorState.classList.add('d-none');
}