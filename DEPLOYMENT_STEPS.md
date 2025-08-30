# 🚀 **Student Allocation System - Deployment Guide**

## 📋 **Prerequisites**
- Node.js 16+ installed
- MetaMask wallet with Monad testnet configured
- Some MONAD testnet tokens for gas fees

## 🔧 **Step 1: Install Dependencies**

```bash
# Install React and frontend dependencies
npm install

# Install Hardhat dependencies (if not already installed)
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
```

## 🏗️ **Step 2: Deploy Smart Contract**

```bash
# Compile the contract
npx hardhat compile

# Deploy to Monad testnet
npx hardhat run scripts/deploy.js --network monad
```

**Important:** Save the deployed contract address from the output!

## 🔗 **Step 3: Update Frontend Configuration**

1. **Update Contract Address** in `src/App.jsx`:
   ```javascript
   const CONTRACT_ADDRESS = "YOUR_DEPLOYED_CONTRACT_ADDRESS_HERE";
   ```

2. **Contract ABI** is already updated with the correct ABI from Remix

## 🎯 **Step 4: Test the Contract**

```bash
# Run Hardhat tests
npx hardhat test

# Test deployed contract (update address first)
npx hardhat run scripts/test-allocation.js --network monad
```

## 🚀 **Step 5: Run Frontend**

```bash
# Start React development server
npm start
```

The app will open at `http://localhost:3000`

## 🧪 **Step 6: Test the System**

1. **Connect MetaMask** to Monad testnet (Chain ID: 10143)
2. **Connect Wallet** in the frontend
3. **Run Allocation** by clicking "Run Allocation" button
4. **View Results** - both personal and complete allocation table

## 📊 **Expected Results**

- **20 students** will be automatically allocated to 5 colleges
- **Higher rank students** get priority for their preferred colleges
- **Each college** has 4 seats maximum
- **Allocation is final** once completed

## 🆘 **Troubleshooting**

### **Common Issues:**
- **Contract not found**: Verify contract address and network
- **Allocation failed**: Check if already completed
- **Wallet connection**: Ensure MetaMask is on Monad testnet

### **Network Configuration:**
- **Monad Testnet**: Chain ID 10143
- **RPC URL**: https://rpc.testnet.monad.xyz
- **Currency**: MONAD

## 🎉 **Success Indicators**

✅ Contract deploys without errors  
✅ Frontend connects to wallet  
✅ Allocation runs successfully  
✅ Results display correctly  
✅ All 20 students get allocated  

---

**Your Student Allocation System is now ready! 🎓✨**
