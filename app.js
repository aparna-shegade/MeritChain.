// MeritChain Frontend dApp
// Connects to StudentResults.sol smart contract on Monad blockchain

// Configuration - will be loaded from config.js
let CONFIG;

// Global variables
let provider, signer, contract, account, isAdmin, isStudent;

// DOM elements
const elements = {
    connectWallet: document.getElementById('connectWallet'),
    disconnectWallet: document.getElementById('disconnectWallet'),
    walletInfo: document.getElementById('walletInfo'),
    accountAddress: document.getElementById('accountAddress'),
    userRole: document.getElementById('userRole'),
    adminDashboard: document.getElementById('adminDashboard'),
    studentDashboard: document.getElementById('studentDashboard'),
    allocationStatus: document.getElementById('allocationStatus'),
    resultsStatus: document.getElementById('resultsStatus'),
    messages: document.getElementById('messages'),
    networkStatus: document.getElementById('networkStatus'),
    switchNetwork: document.getElementById('switchNetwork')
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    checkWalletConnection();
});

// Initialize the application
async function initializeApp() {
    try {
        // Load configuration
        CONFIG = window.MERITCHAIN_CONFIG || {
            CONTRACT_ADDRESS: "0x0000000000000000000000000000000000000000",
            CONTRACT_ABI: [],
            MONAD_RPC_URL: "https://rpc.testnet.monad.xyz",
            CHAIN_ID: 10143,
            NETWORK_DETAILS: {
                chainId: '0x2797',
                chainName: 'Monad Testnet',
                nativeCurrency: { name: 'Monad', symbol: 'MONAD', decimals: 18 },
                rpcUrls: ['https://rpc.testnet.monad.xyz'],
                blockExplorerUrls: ['https://explorer.testnet.monad.xyz']
            }
        };
        
        // Check if MetaMask is installed
        if (typeof window.ethereum === 'undefined') {
            showMessage('MetaMask is not installed. Please install MetaMask to use this dApp.', 'error');
            return;
        }

        // Check if we're on the correct network
        await checkNetwork();
        
        // Update network status display
        await updateNetworkStatus();
        
        // Set up network change listener
        if (window.ethereum) {
            window.ethereum.on('chainChanged', handleChainChanged);
        }
        
        // Load contract ABI (you'll need to copy this from Remix after compilation)
        await loadContractABI();
        
        console.log('🎓 MeritChain dApp initialized successfully!');
        
    } catch (error) {
        console.error('Failed to initialize app:', error);
        showMessage('Failed to initialize application. Please refresh the page.', 'error');
    }
}

// Setup event listeners
function setupEventListeners() {
    // Wallet connection
    elements.connectWallet.addEventListener('click', connectWallet);
    elements.disconnectWallet.addEventListener('click', disconnectWallet);
    
    // Network switching
    if (elements.switchNetwork) {
        elements.switchNetwork.addEventListener('click', switchToMonadNetwork);
    }
    
    // Admin functions
    document.getElementById('addStudent').addEventListener('click', addStudent);
    document.getElementById('bulkUpload').addEventListener('click', bulkUploadStudents);
    document.getElementById('allocateSeats').addEventListener('click', allocateSeats);
    document.getElementById('releaseResults').addEventListener('click', releaseResults);
    
    // Student functions
    document.getElementById('submitPreferences').addEventListener('click', submitPreferences);
}

// Check if MetaMask is connected
async function checkWalletConnection() {
    try {
        if (window.ethereum.selectedAddress) {
            account = window.ethereum.selectedAddress;
            await setupProviderAndContract();
            await checkUserRole();
            updateUI();
        }
    } catch (error) {
        console.error('Error checking wallet connection:', error);
    }
}

// Check if we're on the correct network
async function checkNetwork() {
    try {
        const chainId = await window.ethereum.request({ method: 'eth_chainId' });
        const expectedChainId = '0x' + CONFIG.CHAIN_ID.toString(16);
        
        if (chainId !== expectedChainId) {
            showMessage(`Switching to Monad testnet (Chain ID: ${CONFIG.CHAIN_ID})...`, 'info');
            const switched = await switchToMonadNetwork();
            if (!switched) {
                showMessage(`Please switch to Monad testnet (Chain ID: ${CONFIG.CHAIN_ID}) manually in MetaMask`, 'error');
                return false;
            }
        }
        return true;
    } catch (error) {
        console.error('Error checking network:', error);
        return false;
    }
}

// Switch to Monad testnet
async function switchToMonadNetwork() {
    try {
        // Try to switch to the network
        await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: CONFIG.NETWORK_DETAILS.chainId }]
        });
        showMessage('Successfully switched to Monad testnet!', 'success');
        return true;
    } catch (switchError) {
        // This error code indicates that the chain has not been added to MetaMask
        if (switchError.code === 4902) {
            try {
                // Add the network to MetaMask
                await window.ethereum.request({
                    method: 'wallet_addEthereumChain',
                    params: [CONFIG.NETWORK_DETAILS]
                });
                showMessage('Monad testnet added to MetaMask successfully!', 'success');
                return true;
            } catch (addError) {
                console.error('Error adding network:', addError);
                showMessage('Failed to add Monad testnet to MetaMask. Please add it manually.', 'error');
                return false;
            }
        } else {
            console.error('Error switching network:', switchError);
            showMessage('Failed to switch to Monad testnet. Please switch manually.', 'error');
            return false;
        }
    }
}

// Load contract ABI from Remix artifacts
async function loadContractABI() {
    // You need to copy the ABI from Remix after compiling your contract
    // Go to Remix → Compile → StudentResults.sol → Copy ABI
    // Then paste it here or load from a file
    
    // For now, we'll use a minimal ABI with the functions we need
    CONFIG.CONTRACT_ABI = [
        "function adminWallet() view returns (address)",
        "function addStudent(address studentAddress, string name, uint256 marks, uint256 rank)",
        "function setPreferences(uint256 college1, uint256 college2, uint256 college3)",
        "function allocateSeats()",
        "function releaseResults()",
        "function getStudentResult(address studentAddress) view returns (uint256 collegeId, bool allocated)",
        "function getStudentInfo(address studentAddress) view returns (string name, uint256 marks, uint256 rank, bool preferencesSet, uint256[3] preferences, uint256 allocatedCollege, bool allocated)",
        "function getCollegeInfo(uint256 collegeId) view returns (string name, uint256 capacity, uint256 filledSeats)",
        "function getTotalStudents() view returns (uint256)",
        "function getStudentByIndex(uint256 index) view returns (address)",
        "function isStudent(address studentAddress) view returns (bool)",
        "function isAdmin(address addressToCheck) view returns (bool)",
        "function getSystemStatus() view returns (bool allocationCompleted, bool resultsReleased)"
    ];
}

// Connect MetaMask wallet
async function connectWallet() {
    try {
        showMessage('Connecting to MetaMask...', 'info');
        
        // Request account access
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        account = accounts[0];
        
        if (!account) {
            throw new Error('No account selected');
        }
        
        // Ensure we're on the correct network
        await checkNetwork();
        
        await setupProviderAndContract();
        await checkUserRole();
        updateUI();
        
        showMessage('Wallet connected successfully!', 'success');
        
        // Listen for account changes
        window.ethereum.on('accountsChanged', handleAccountsChanged);
        
        // Listen for network changes
        window.ethereum.on('chainChanged', handleChainChanged);
        
    } catch (error) {
        console.error('Error connecting wallet:', error);
        showMessage('Failed to connect wallet: ' + error.message, 'error');
    }
}

// Setup provider and contract
async function setupProviderAndContract() {
    try {
        // Create provider and signer
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();
        
        // Create contract instance
        contract = new ethers.Contract(CONFIG.CONTRACT_ADDRESS, CONFIG.CONTRACT_ABI, signer);
        
        // Load initial data
        await loadSystemStatus();
        await loadCollegesInfo();
        await loadStudentsList();
        
    } catch (error) {
        console.error('Error setting up provider and contract:', error);
        throw error;
    }
}

// Check user role (admin or student)
async function checkUserRole() {
    try {
        if (!contract || !account) return;
        
        // Check if user is admin
        isAdmin = await contract.isAdmin(account);
        
        // Check if user is student
        isStudent = await contract.isStudent(account);
        
        console.log(`User role - Admin: ${isAdmin}, Student: ${isStudent}`);
        
    } catch (error) {
        console.error('Error checking user role:', error);
        isAdmin = false;
        isStudent = false;
    }
}

// Handle account changes
async function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
        // MetaMask is locked or user has no accounts
        disconnectWallet();
    } else if (accounts[0] !== account) {
        // Account changed
        account = accounts[0];
        await checkUserRole();
        updateUI();
        showMessage('Account changed', 'info');
    }
}

// Handle chain/network changes
async function handleChainChanged(chainId) {
    console.log('Network changed to:', chainId);
    
    // Update network status
    await updateNetworkStatus();
    
    // Check if we're on the correct network
    const expectedChainId = '0x' + CONFIG.CHAIN_ID.toString(16);
    
    if (chainId === expectedChainId) {
        showMessage('Connected to Monad testnet!', 'success');
        // Reconnect to contract if needed
        if (account) {
            await setupProviderAndContract();
        }
    } else {
        showMessage('Please switch to Monad testnet', 'error');
    }
}

// Disconnect wallet
function disconnectWallet() {
    account = null;
    isAdmin = false;
    isStudent = false;
    provider = null;
    signer = null;
    contract = null;
    
    updateUI();
    showMessage('Wallet disconnected', 'info');
}

// Update UI based on connection status and role
async function updateUI() {
    // Update network status
    await updateNetworkStatus();
    
    if (account) {
        elements.connectWallet.style.display = 'none';
        elements.walletInfo.style.display = 'inline-block';
        elements.accountAddress.textContent = formatAddress(account);
        
        if (isAdmin) {
            elements.userRole.textContent = '👑 Admin';
            elements.adminDashboard.style.display = 'block';
            elements.studentDashboard.style.display = 'none';
        } else if (isStudent) {
            elements.userRole.textContent = '👨‍🎓 Student';
            elements.adminDashboard.style.display = 'none';
            elements.studentDashboard.style.display = 'block';
            loadStudentInfo();
        } else {
            elements.userRole.textContent = '👤 Public';
            elements.adminDashboard.style.display = 'none';
            elements.studentDashboard.style.display = 'none';
        }
    } else {
        elements.connectWallet.style.display = 'inline-block';
        elements.walletInfo.style.display = 'none';
        elements.adminDashboard.style.display = 'none';
        elements.studentDashboard.style.display = 'none';
    }
}

// Load system status
async function loadSystemStatus() {
    try {
        if (!contract) return;
        
        const [allocationCompleted, resultsReleased] = await contract.getSystemStatus();
        
        // Update status badges
        elements.allocationStatus.textContent = allocationCompleted ? '✅ Completed' : '⏳ Pending';
        elements.allocationStatus.className = `status-badge ${allocationCompleted ? 'success' : 'pending'}`;
        
        elements.resultsStatus.textContent = resultsReleased ? '✅ Released' : '⏳ Pending';
        elements.resultsStatus.className = `status-badge ${resultsReleased ? 'success' : 'pending'}`;
        
    } catch (error) {
        console.error('Error loading system status:', error);
    }
}

// Load colleges information
async function loadCollegesInfo() {
    try {
        if (!contract) return;
        
        const collegesContainer = document.getElementById('collegesInfo');
        let collegesHTML = '';
        
        for (let i = 1; i <= 5; i++) {
            try {
                const [name, capacity, filledSeats] = await contract.getCollegeInfo(i);
                const fillRate = Math.round((filledSeats / capacity) * 100);
                
                let fillRateClass = 'fill-rate-low';
                if (fillRate > 80) fillRateClass = 'fill-rate-high';
                else if (fillRate > 50) fillRateClass = 'fill-rate-medium';
                
                collegesHTML += `
                    <div class="college-card">
                        <div class="college-name">${name}</div>
                        <div class="college-capacity">Capacity: ${capacity} | Filled: ${filledSeats}</div>
                        <div class="college-fill-rate ${fillRateClass}">${fillRate}% Filled</div>
                    </div>
                `;
            } catch (error) {
                console.error(`Error loading college ${i}:`, error);
            }
        }
        
        collegesContainer.innerHTML = collegesHTML || '<p>No colleges found.</p>';
        
    } catch (error) {
        console.error('Error loading colleges info:', error);
    }
}

// Load students list (admin view)
async function loadStudentsList() {
    try {
        if (!contract || !isAdmin) return;
        
        const studentsContainer = document.getElementById('studentsList');
        const totalStudents = await contract.getTotalStudents();
        
        if (totalStudents === 0) {
            studentsContainer.innerHTML = '<p>No students added yet.</p>';
            return;
        }
        
        let studentsHTML = '';
        
        for (let i = 0; i < totalStudents; i++) {
            try {
                const studentAddress = await contract.getStudentByIndex(i);
                const [name, marks, rank, preferencesSet, preferences, allocatedCollege, allocated] = await contract.getStudentInfo(studentAddress);
                
                studentsHTML += `
                    <div class="student-item">
                        <div class="student-details">
                            <div class="student-name">${name}</div>
                            <div class="student-address">${formatAddress(studentAddress)}</div>
                        </div>
                        <div class="student-marks-rank">
                            <div class="student-marks">Marks: ${marks}</div>
                            <div class="student-rank">Rank: ${rank}</div>
                            <div>${preferencesSet ? '✅ Preferences Set' : '⏳ No Preferences'}</div>
                            ${allocated ? `<div>🏫 College: ${allocatedCollege}</div>` : ''}
                        </div>
                    </div>
                `;
            } catch (error) {
                console.error(`Error loading student ${i}:`, error);
            }
        }
        
        studentsContainer.innerHTML = studentsHTML;
        
    } catch (error) {
        console.error('Error loading students list:', error);
    }
}

// Load student information (student view)
async function loadStudentInfo() {
    try {
        if (!contract || !isStudent || !account) return;
        
        const studentInfoContainer = document.getElementById('studentInfo');
        const [name, marks, rank, preferencesSet, preferences, allocatedCollege, allocated] = await contract.getStudentInfo(account);
        
        const studentInfoHTML = `
            <div class="student-info-grid">
                <div class="info-item">
                    <div class="info-label">Name</div>
                    <div class="info-value">${name}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Marks</div>
                    <div class="info-value">${marks}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Rank</div>
                    <div class="info-value">${rank}</div>
                </div>
                <div class="info-item">
                    <div class="info-label">Preferences</div>
                    <div class="info-value">${preferencesSet ? '✅ Set' : '⏳ Not Set'}</div>
                </div>
                ${allocated ? `
                <div class="info-item">
                    <div class="info-label">Allocated College</div>
                    <div class="info-value">${allocatedCollege}</div>
                </div>
                ` : ''}
            </div>
        `;
        
        studentInfoContainer.innerHTML = studentInfoHTML;
        
        // Update preferences section
        updatePreferencesSection(preferencesSet, preferences);
        
        // Load allocation results
        loadAllocationResults();
        
    } catch (error) {
        console.error('Error loading student info:', error);
        document.getElementById('studentInfo').innerHTML = '<p>Error loading student information.</p>';
    }
}

// Update preferences section
function updatePreferencesSection(preferencesSet, preferences) {
    const preferencesSection = document.getElementById('preferencesSection');
    
    if (preferencesSet) {
        // Show current preferences
        preferencesSection.innerHTML = `
            <div class="allocation-pending">
                <h4>✅ Preferences Already Submitted</h4>
                <p>1st Choice: College ${preferences[0]}</p>
                <p>2nd Choice: College ${preferences[1]}</p>
                <p>3rd Choice: College ${preferences[2]}</p>
                <p><em>Preferences cannot be changed after submission.</em></p>
            </div>
        `;
    } else {
        // Show preference form
        preferencesSection.innerHTML = `
            <div class="college-selection">
                <label>1st Choice:</label>
                <select id="pref1" class="select">
                    <option value="">Select College</option>
                    <option value="1">Engineering College A (Capacity: 20)</option>
                    <option value="2">Medical College B (Capacity: 15)</option>
                    <option value="3">Arts College C (Capacity: 25)</option>
                    <option value="4">Business College D (Capacity: 30)</option>
                    <option value="5">Science College E (Capacity: 22)</option>
                </select>
            </div>
            <div class="college-selection">
                <label>2nd Choice:</label>
                <select id="pref2" class="select">
                    <option value="">Select College</option>
                    <option value="1">Engineering College A (Capacity: 20)</option>
                    <option value="2">Medical College B (Capacity: 15)</option>
                    <option value="3">Arts College C (Capacity: 25)</option>
                    <option value="4">Business College D (Capacity: 30)</option>
                    <option value="5">Science College E (Capacity: 22)</option>
                </select>
            </div>
            <div class="college-selection">
                <label>3rd Choice:</label>
                <select id="pref3" class="select">
                    <option value="">Select College</option>
                    <option value="1">Engineering College A (Capacity: 20)</option>
                    <option value="2">Medical College B (Capacity: 15)</option>
                    <option value="3">Arts College C (Capacity: 25)</option>
                    <option value="4">Business College D (Capacity: 30)</option>
                    <option value="5">Science College E (Capacity: 22)</option>
                </select>
            </div>
            <button id="submitPreferences" class="btn btn-primary">Submit Preferences</button>
        `;
        
        // Re-attach event listener
        document.getElementById('submitPreferences').addEventListener('click', submitPreferences);
    }
}

// Load allocation results
async function loadAllocationResults() {
    try {
        if (!contract || !isStudent || !account) return;
        
        const resultsContainer = document.getElementById('allocationResults');
        const [allocationCompleted, resultsReleased] = await contract.getSystemStatus();
        
        if (!allocationCompleted) {
            resultsContainer.innerHTML = `
                <div class="allocation-pending">
                    <h4>⏳ Seat Allocation Pending</h4>
                    <p>Admin has not run the seat allocation yet.</p>
                </div>
            `;
            return;
        }
        
        if (!resultsReleased) {
            resultsContainer.innerHTML = `
                <div class="allocation-pending">
                    <h4>✅ Allocation Completed</h4>
                    <p>Seats have been allocated but results are not yet released.</p>
                </div>
            `;
            return;
        }
        
        // Results are released, show allocation
        const [collegeId, allocated] = await contract.getStudentResult(account);
        
        if (allocated) {
            const [collegeName] = await contract.getCollegeInfo(collegeId);
            resultsContainer.innerHTML = `
                <div class="allocation-success">
                    <h4>🎓 Congratulations!</h4>
                    <p>You have been allocated to: <strong>${collegeName}</strong></p>
                    <p>College ID: ${collegeId}</p>
                </div>
            `;
        } else {
            resultsContainer.innerHTML = `
                <div class="allocation-pending">
                    <h4>😔 No Allocation</h4>
                    <p>Unfortunately, you were not allocated to any college based on your preferences and rank.</p>
                </div>
            `;
        }
        
    } catch (error) {
        console.error('Error loading allocation results:', error);
        document.getElementById('allocationResults').innerHTML = '<p>Error loading allocation results.</p>';
    }
}

// Load all students (public view)
async function loadAllStudents() {
    try {
        if (!contract) return;
        
        const allStudentsContainer = document.getElementById('allStudents');
        const totalStudents = await contract.getTotalStudents();
        
        if (totalStudents === 0) {
            allStudentsContainer.innerHTML = '<p>No students to display.</p>';
            return;
        }
        
        let studentsHTML = '';
        
        for (let i = 0; i < totalStudents; i++) {
            try {
                const studentAddress = await contract.getStudentByIndex(i);
                const [name, marks, rank, preferencesSet, preferences, allocatedCollege, allocated] = await contract.getStudentInfo(studentAddress);
                
                let collegeInfo = '';
                if (allocated && allocatedCollege > 0) {
                    try {
                        const [collegeName] = await contract.getCollegeInfo(allocatedCollege);
                        collegeInfo = `<span class="result-college">${collegeName}</span>`;
                    } catch (error) {
                        collegeInfo = `<span class="result-college">College ${allocatedCollege}</span>`;
                    }
                }
                
                studentsHTML += `
                    <div class="student-result-item">
                        <div class="student-details">
                            <div class="student-name">${name}</div>
                            <div class="student-address">${formatAddress(studentAddress)}</div>
                        </div>
                        <div class="student-marks-rank">
                            <div class="student-marks">Marks: ${marks}</div>
                            <div class="student-rank">Rank: ${rank}</div>
                        </div>
                        <div class="result-college">
                            ${collegeInfo || 'Not Allocated'}
                        </div>
                    </div>
                `;
            } catch (error) {
                console.error(`Error loading student ${i}:`, error);
            }
        }
        
        allStudentsContainer.innerHTML = studentsHTML;
        
    } catch (error) {
        console.error('Error loading all students:', error);
    }
}

// ============ ADMIN FUNCTIONS ============

// Add single student
async function addStudent() {
    try {
        if (!contract || !isAdmin) {
            showMessage('Only admin can add students', 'error');
            return;
        }
        
        const address = document.getElementById('studentAddress').value.trim();
        const name = document.getElementById('studentName').value.trim();
        const marks = parseInt(document.getElementById('studentMarks').value);
        const rank = parseInt(document.getElementById('studentRank').value);
        
        // Validation
        if (!address || !name || isNaN(marks) || isNaN(rank)) {
            showMessage('Please fill all fields with valid values', 'error');
            return;
        }
        
        if (marks < 0 || marks > 100) {
            showMessage('Marks must be between 0 and 100', 'error');
            return;
        }
        
        if (rank < 1) {
            showMessage('Rank must be greater than 0', 'error');
            return;
        }
        
        showMessage('Adding student...', 'info');
        
        const tx = await contract.addStudent(address, name, marks, rank);
        await tx.wait();
        
        showMessage(`Student ${name} added successfully!`, 'success');
        
        // Clear form and reload data
        document.getElementById('studentAddress').value = '';
        document.getElementById('studentName').value = '';
        document.getElementById('studentMarks').value = '';
        document.getElementById('studentRank').value = '';
        
        await loadStudentsList();
        await loadAllStudents();
        
    } catch (error) {
        console.error('Error adding student:', error);
        showMessage('Failed to add student: ' + error.message, 'error');
    }
}

// Bulk upload students
async function bulkUploadStudents() {
    try {
        if (!contract || !isAdmin) {
            showMessage('Only admin can upload students', 'error');
            return;
        }
        
        const bulkData = document.getElementById('bulkStudents').value.trim();
        if (!bulkData) {
            showMessage('Please enter student data', 'error');
            return;
        }
        
        const lines = bulkData.split('\n').filter(line => line.trim());
        if (lines.length === 0) {
            showMessage('No valid data found', 'error');
            return;
        }
        
        showMessage(`Processing ${lines.length} students...`, 'info');
        
        let successCount = 0;
        let failCount = 0;
        
        for (let i = 0; i < lines.length; i++) {
            try {
                const [address, name, marks, rank] = lines[i].split(',').map(item => item.trim());
                
                if (!address || !name || !marks || !rank) {
                    console.warn(`Skipping invalid line ${i + 1}: ${lines[i]}`);
                    continue;
                }
                
                const marksNum = parseInt(marks);
                const rankNum = parseInt(rank);
                
                if (isNaN(marksNum) || isNaN(rankNum) || marksNum < 0 || marksNum > 100 || rankNum < 1) {
                    console.warn(`Skipping invalid data on line ${i + 1}: ${lines[i]}`);
                    continue;
                }
                
                const tx = await contract.addStudent(address, name, marksNum, rankNum);
                await tx.wait();
                
                successCount++;
                showMessage(`Added student ${name} (${successCount}/${lines.length})`, 'success');
                
                // Small delay to avoid overwhelming the network
                await new Promise(resolve => setTimeout(resolve, 1000));
                
            } catch (error) {
                console.error(`Error processing line ${i + 1}:`, error);
                failCount++;
            }
        }
        
        showMessage(`Bulk upload completed! Success: ${successCount}, Failed: ${failCount}`, 'success');
        
        // Clear form and reload data
        document.getElementById('bulkStudents').value = '';
        await loadStudentsList();
        await loadAllStudents();
        
    } catch (error) {
        console.error('Error in bulk upload:', error);
        showMessage('Bulk upload failed: ' + error.message, 'error');
    }
}

// Run seat allocation
async function allocateSeats() {
    try {
        if (!contract || !isAdmin) {
            showMessage('Only admin can run allocation', 'error');
            return;
        }
        
        showMessage('Running seat allocation...', 'info');
        
        const tx = await contract.allocateSeats();
        await tx.wait();
        
        showMessage('Seat allocation completed successfully!', 'success');
        
        // Reload data
        await loadSystemStatus();
        await loadCollegesInfo();
        await loadStudentsList();
        await loadAllStudents();
        
    } catch (error) {
        console.error('Error running allocation:', error);
        showMessage('Failed to run allocation: ' + error.message, 'error');
    }
}

// Release results
async function releaseResults() {
    try {
        if (!contract || !isAdmin) {
            showMessage('Only admin can release results', 'error');
            return;
        }
        
        showMessage('Releasing results...', 'info');
        
        const tx = await contract.releaseResults();
        await tx.wait();
        
        showMessage('Results released successfully!', 'success');
        
        // Reload data
        await loadSystemStatus();
        await loadAllStudents();
        
    } catch (error) {
        console.error('Error releasing results:', error);
        showMessage('Failed to release results: ' + error.message, 'error');
    }
}

// ============ STUDENT FUNCTIONS ============

// Submit preferences
async function submitPreferences() {
    try {
        if (!contract || !isStudent) {
            showMessage('Only students can submit preferences', 'error');
            return;
        }
        
        const pref1 = parseInt(document.getElementById('pref1').value);
        const pref2 = parseInt(document.getElementById('pref2').value);
        const pref3 = parseInt(document.getElementById('pref3').value);
        
        // Validation
        if (!pref1 || !pref2 || !pref3) {
            showMessage('Please select all three preferences', 'error');
            return;
        }
        
        if (pref1 === pref2 || pref1 === pref3 || pref2 === pref3) {
            showMessage('Please select three different colleges', 'error');
            return;
        }
        
        if (pref1 < 1 || pref1 > 5 || pref2 < 1 || pref2 > 5 || pref3 < 1 || pref3 > 5) {
            showMessage('Please select valid college IDs (1-5)', 'error');
            return;
        }
        
        showMessage('Submitting preferences...', 'info');
        
        const tx = await contract.setPreferences(pref1, pref2, pref3);
        await tx.wait();
        
        showMessage('Preferences submitted successfully!', 'success');
        
        // Reload student info
        await loadStudentInfo();
        
    } catch (error) {
        console.error('Error submitting preferences:', error);
        showMessage('Failed to submit preferences: ' + error.message, 'error');
    }
}

// ============ UTILITY FUNCTIONS ============

// Update network status display
async function updateNetworkStatus() {
    try {
        if (!window.ethereum) {
            elements.networkStatus.textContent = 'MetaMask Not Installed';
            elements.networkStatus.className = 'network-badge error';
            return;
        }

        const chainId = await window.ethereum.request({ method: 'eth_chainId' });
        const expectedChainId = '0x' + CONFIG.CHAIN_ID.toString(16);
        
        if (chainId === expectedChainId) {
            elements.networkStatus.textContent = 'Monad Testnet';
            elements.networkStatus.className = 'network-badge success';
            if (elements.switchNetwork) {
                elements.switchNetwork.style.display = 'none';
            }
        } else {
            const currentNetwork = getNetworkName(chainId);
            elements.networkStatus.textContent = currentNetwork;
            elements.networkStatus.className = 'network-badge error';
            if (elements.switchNetwork) {
                elements.switchNetwork.style.display = 'inline-block';
            }
        }
    } catch (error) {
        console.error('Error updating network status:', error);
        elements.networkStatus.textContent = 'Error';
        elements.networkStatus.className = 'network-badge error';
    }
}

// Get network name from chain ID
function getNetworkName(chainId) {
    const networks = {
        '0x1': 'Ethereum Mainnet',
        '0x5': 'Goerli Testnet',
        '0xaa36a7': 'Sepolia Testnet',
        '0x89': 'Polygon',
        '0xa': 'Optimism',
        '0xa4b1': 'Arbitrum',
        '0x2797': 'Monad Testnet'
    };
    return networks[chainId] || `Chain ID: ${parseInt(chainId, 16)}`;
}

// Format address for display
function formatAddress(address) {
    if (!address) return '';
    return address.slice(0, 6) + '...' + address.slice(-4);
}

// Show message
function showMessage(message, type = 'info') {
    const messageElement = document.createElement('div');
    messageElement.className = `message ${type}`;
    messageElement.textContent = message;
    
    elements.messages.appendChild(messageElement);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (messageElement.parentNode) {
            messageElement.parentNode.removeChild(messageElement);
        }
    }, 5000);
}

// Refresh all data
async function refreshAllData() {
    try {
        await loadSystemStatus();
        await loadCollegesInfo();
        await loadStudentsList();
        await loadAllStudents();
        
        if (isStudent) {
            await loadStudentInfo();
        }
        
    } catch (error) {
        console.error('Error refreshing data:', error);
    }
}

// Auto-refresh every 30 seconds
setInterval(refreshAllData, 30000);

console.log('🚀 MeritChain Frontend dApp loaded!');
console.log('📝 Remember to:');
console.log('1. Update CONTRACT_ADDRESS with your deployed contract address');
console.log('2. Update CONTRACT_ABI with the ABI from Remix');
console.log('3. Update MONAD_RPC_URL and CHAIN_ID with actual Monad testnet values');
