# 🎓 Student Seat Allocation System

A smart contract and React frontend for automatic student seat allocation based on merit rank and college preferences on the Monad blockchain.

## 🏗️ **System Overview**

- **Smart Contract**: Automatically allocates students to colleges based on rank order
- **Fixed Preferences**: Each student has pre-defined college preferences (no user input needed)
- **Merit-Based**: Higher rank students get allocated first
- **College Capacity**: Each college has 4 seats (configurable)
- **One-Click Allocation**: Single function call completes entire allocation process

## 📊 **Student Data Included**

The system includes 20 students with their:
- Wallet addresses
- Names, marks, and ranks
- Pre-defined college preferences (3 choices each)
- 5 colleges: KLE Tech, IIIT Dharwad, SDM Dharwad, Jain College, BVB College

## 🚀 **Quick Start**

### 1. **Deploy Smart Contract**

```bash
# Compile and deploy to Monad testnet
npx hardhat compile
npx hardhat run scripts/deploy.js --network monad
```

### 2. **Update Contract Address**

After deployment, update the contract address in:
- `frontend/src/App.jsx` (line 18)
- Copy the contract ABI from `artifacts/contracts/StudentAllocation.sol/StudentAllocation.json`

### 3. **Run Frontend**

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

## 🔧 **Smart Contract Functions**

### **Core Functions**
- `allocateSeats()` - Runs the allocation algorithm (one-time execution)
- `getStudentResult(address)` - Returns individual student result
- `getAllResults()` - Returns complete allocation results

### **View Functions**
- `allocationCompleted()` - Checks if allocation is done
- `getTotalStudents()` - Returns total student count
- `getCollegeInfo(id)` - Returns college details

## 🎯 **Allocation Algorithm**

1. **Sort by Rank**: Students are sorted by rank (ascending)
2. **Preference Matching**: Try to allocate based on 1st, 2nd, 3rd preferences
3. **Capacity Check**: Only allocate if college has available seats
4. **Fallback**: If no preferences available, assign to first available college
5. **One-Time**: Allocation can only be run once

## 🎨 **Frontend Features**

- **Wallet Connection**: MetaMask integration
- **Allocation Status**: Shows pending/completed status
- **Personal Results**: Individual student can see their allocation
- **Complete Results**: Full table of all allocations
- **Responsive Design**: Mobile-friendly with Tailwind CSS

## 📱 **User Experience**

1. **Connect Wallet**: Students connect their MetaMask wallet
2. **View Status**: See if allocation is pending or completed
3. **Run Allocation**: Admin/anyone can trigger the allocation (one-time)
4. **View Results**: See personal result and complete allocation table

## 🔒 **Security Features**

- **One-Time Execution**: `allocateSeats()` can only be called once
- **No Admin Override**: Results are final once allocation is complete
- **Preference Lock**: Student preferences are hardcoded and immutable

## 🛠️ **Technical Stack**

- **Smart Contract**: Solidity 0.8.19
- **Frontend**: React 18 + Tailwind CSS
- **Blockchain**: Monad testnet
- **Wallet**: MetaMask integration
- **Library**: Ethers.js 5.7.2

## 📋 **Deployment Checklist**

- [ ] Deploy contract to Monad testnet
- [ ] Update contract address in frontend
- [ ] Copy contract ABI to frontend
- [ ] Test wallet connection
- [ ] Test allocation function
- [ ] Verify results display

## 🎯 **Expected Results**

Based on the algorithm:
- **Rank 1-4**: Likely get KLE Tech (top preference)
- **Rank 5-8**: Likely get IIIT Dharwad or other top choices
- **Rank 9-12**: Mid-tier colleges based on preferences
- **Rank 13-20**: Remaining available seats

## 🆘 **Troubleshooting**

### **Common Issues**
- **Contract not found**: Verify contract address and ABI
- **Allocation failed**: Check if already completed
- **Wallet connection**: Ensure MetaMask is installed and connected to Monad testnet

### **Network Issues**
- Ensure you're connected to Monad testnet (Chain ID: 10143)
- Have sufficient MONAD tokens for gas fees

## 📞 **Support**

For issues or questions:
1. Check browser console for error messages
2. Verify contract deployment on Monad explorer
3. Ensure all dependencies are installed correctly

---

**Built for Monad Blockchain • Merit-Based Education Allocation**
