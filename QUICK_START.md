# 🚀 MeritChain Quick Start Guide

Get your student results dApp running in 5 minutes!

## 📁 Files Created

- ✅ `contracts/StudentResults.sol` - Smart contract
- ✅ `index.html` - Frontend interface
- ✅ `styles.css` - Styling
- ✅ `app.js` - Frontend logic with ethers.js
- ✅ `package.json` - Dependencies
- ✅ `config.js` - Configuration
- ✅ `DEPLOYMENT_GUIDE.md` - Complete deployment guide

## ⚡ Quick Start (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Deploy Contract (Remix IDE)
1. Go to [remix.ethereum.org](https://remix.ethereum.org)
2. Copy `contracts/StudentResults.sol` into Remix
3. Compile and deploy with admin wallet: `0x67576127ED8D7ce0abA84d2D04977F69ce7dbdC6`
4. Copy contract address and ABI

### 3. Update Configuration
Edit `config.js`:
```javascript
CONTRACT_ADDRESS: "0x...", // Your deployed address
CONTRACT_ABI: [...], // Your ABI from Remix
MONAD_RPC_URL: "https://rpc.testnet.monad.xyz", // Actual Monad RPC
CHAIN_ID: 1337 // Actual Monad chain ID
```

### 4. Run Frontend
```bash
npm start
# Open http://localhost:3000
```

### 5. Test the dApp
1. Connect admin wallet → Add students → Run allocation → Release results
2. Connect student wallet → Submit preferences → View results
3. Public view shows all results

## 🎯 What You Get

- **Single Smart Contract**: Handles everything
- **Admin Dashboard**: Add students, run allocation, release results
- **Student Dashboard**: Submit preferences, view results
- **Public View**: See all results and allocations
- **MetaMask Integration**: Full wallet support
- **Responsive Design**: Works on all devices

## 🔗 Key Features

- ✅ 5 colleges with configurable capacities
- ✅ 3 college preferences per student
- ✅ Merit-based seat allocation
- ✅ Role-based access control
- ✅ Real-time status updates
- ✅ Bulk student upload
- ✅ No backend required

## 📚 Full Documentation

See `DEPLOYMENT_GUIDE.md` for complete step-by-step instructions.

---

**🚀 Ready to deploy? Follow the steps above!**
