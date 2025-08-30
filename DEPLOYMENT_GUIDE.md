# 🚀 MeritChain Deployment Guide

Complete step-by-step guide to deploy your StudentResults smart contract on Monad testnet and run the frontend dApp.

## 📋 Prerequisites

- **MetaMask** installed in your browser
- **Monad testnet** added to MetaMask
- **Test MONAD tokens** for gas fees
- **VS Code** or any code editor
- **Node.js** (v16 or higher)

## 🔧 Step 1: Deploy Smart Contract on Monad Testnet

### 1.1 Add Monad Testnet to MetaMask

1. Open MetaMask
2. Click on the network dropdown (usually shows "Ethereum Mainnet")
3. Click "Add Network" → "Add Network Manually"
4. Fill in the details:
   - **Network Name**: `Monad Testnet`
   - **RPC URL**: `https://rpc.testnet.monad.xyz` (update with actual URL)
   - **Chain ID**: `1337` (update with actual Monad testnet ID)
   - **Currency Symbol**: `MONAD`
   - **Block Explorer**: `https://explorer.monad.xyz` (update with actual URL)

### 1.2 Get Test MONAD Tokens

1. Visit the Monad testnet faucet (check Monad documentation)
2. Enter your wallet address
3. Request test tokens

### 1.3 Deploy Contract Using Remix IDE

1. **Open Remix IDE**: Go to [remix.ethereum.org](https://remix.ethereum.org)

2. **Create New File**:
   - Click the "+" icon in the file explorer
   - Name it `StudentResults.sol`
   - Copy and paste the complete contract code from `contracts/StudentResults.sol`

3. **Compile Contract**:
   - Go to the "Solidity Compiler" tab (left sidebar)
   - Click "Compile StudentResults.sol"
   - Ensure compilation is successful (green checkmark)

4. **Deploy Contract**:
   - Go to "Deploy & Run Transactions" tab
   - **Environment**: Select "Injected Provider - MetaMask"
   - **Account**: Ensure your admin wallet is selected
   - **Contract**: Select "StudentResults"
   - **Constructor Parameters**: 
     - `_adminWallet`: `0x67576127ED8D7ce0abA84d2D04977F69ce7dbdC6` (from your admin.csv)
   - Click "Deploy"
   - Confirm the transaction in MetaMask

5. **Get Contract Address**:
   - After successful deployment, copy the contract address
   - It will appear in the "Deployed Contracts" section

### 1.4 Copy Contract ABI

1. In Remix, go to "Solidity Compiler" tab
2. Click on "StudentResults.sol" under "Compilation Details"
3. Click "Copy ABI" button
4. Save this ABI for the next step

## 🔗 Step 2: Configure Frontend

### 2.1 Update Configuration

1. Open `app.js` in your code editor
2. Update the `CONFIG` object:

```javascript
const CONFIG = {
    // Update with your deployed contract address
    CONTRACT_ADDRESS: "0x...", // Your actual contract address
    
    // Paste the ABI you copied from Remix
    CONTRACT_ABI: [...], // Your actual ABI
    
    // Update with actual Monad testnet values
    MONAD_RPC_URL: "https://rpc.testnet.monad.xyz",
    CHAIN_ID: 1337 // Actual Monad testnet chain ID
};
```

### 2.2 Install Dependencies

```bash
# Install dependencies
npm install

# Or install manually if needed
npm install ethers@5.7.2
npm install --save-dev http-server live-server
```

## 🚀 Step 3: Run Frontend dApp

### 3.1 Start Local Server

```bash
# Option 1: Using npm script
npm start

# Option 2: Using live-server (auto-refresh)
npm run dev

# Option 3: Manual start
npx http-server -p 3000 -c-1
```

### 3.2 Open in Browser

1. Open your browser
2. Go to `http://localhost:3000`
3. You should see the MeritChain dApp interface

## 👥 Step 4: Add Students to Contract

### 4.1 Connect Admin Wallet

1. Click "🔗 Connect MetaMask" button
2. Ensure you're connected with the admin wallet: `0x67576127ED8D7ce0abA84d2D04977F69ce7dbdC6`
3. You should see "👑 Admin" role displayed

### 4.2 Add Students Individually

1. In the Admin Dashboard, use the "Add Students" form:
   - **Student Address**: `0x4A733D74ecB9f7d4E3E9876274bF724d0DbCE663`
   - **Name**: `Aarav Patel`
   - **Marks**: `99`
   - **Rank**: `1`
   - Click "Add Student"

2. Repeat for all 20 students from your students.csv

### 4.3 Bulk Upload (Recommended)

1. In the "Bulk Upload Students" section, paste this data:

```csv
0x4A733D74ecB9f7d4E3E9876274bF724d0DbCE663,Aarav Patel,99,1
0x56442E239e7e93FF122fD9Ca9Bd0DCf1ACFFf7E6,Kavya Verma,76,14
0xE3Eeb20bcD2Bd4606Fc2dD18ac9eB66E7852cE2F,Rahul Kapoor,79,9
0xf8B6aaDf9870ade92b6D57679c09c24569A869F0,Diya Mishra,65,19
0x82Af224fe25c29Ca41F39051093AF3205824AbD7,Kunal Sharma,93,4
0xC541f839247609A3b9a546B024b750Ae46267f9e,Ishita Nair,79,9
0xD4ad8BC0114dE6d50b5F80A9bE7B8C85f23C21f0,Rohan Mehta,79,9
0x741576F86Cb78304c6937309Fef450ab40eFadA2,Ananya Iyer,87,6
0x9A3943BB599c9B5FAd707bCB39763A6703120cE1,Siddharth Joshi,74,15
0x3eEFcFF49ccFB252f96E2f8C1aaF5BC13A1F0Ef5,Meera Reddy,77,12
0xf972d56De1359E55580C3c7bF02d8E03d070410b,Arjun Gupta,93,4
0x8d41Dff9e425401a38dE6F5cEcff4f64c762C4A5,Pooja Malhotra,77,12
0x560c3677AfD5A8f158456b0F816F898eCcaFCa42,Nikhil Bansal,80,8
0xf874c8687CD3d4E458D82205b536139DC9E12fbd,Shruti Deshmukh,70,17
0xD3Dc2b9EB24aD1027D2c0F511448531711a2F795,Manav Saxena,62,20
0x7372146cCF9B4cAeceC615E2E4a740c23E4aE6a,Tanvi Choudhary,99,1
0x943692F8965aa14CD1513A673AF834381E1a7D1b,Aditya Kulkarni,71,16
0xDf254eE7aDe7E2a2F418965771fF3110394371CB,Neha Agarwal,66,18
0x4d68F4e8c3d14d0811F7Fc7b27aAf3F457D11B13,Yash Thakur,84,7
0x2978264f32026B8584Eb720D8108D981CdD20b5e,Priya Singh,96,3
```

2. Click "Upload Bulk Students"
3. Wait for all transactions to complete

## 🎯 Step 5: Test Student Functions

### 5.1 Connect Student Wallet

1. In MetaMask, switch to a different account (one of the student addresses)
2. Refresh the page
3. Click "🔗 Connect MetaMask"
4. You should see "👨‍🎓 Student" role

### 5.2 Submit Preferences

1. In the Student Dashboard, select your 3 college preferences:
   - 1st Choice: Select a college (1-5)
   - 2nd Choice: Select a different college
   - 3rd Choice: Select a third different college
2. Click "Submit Preferences"
3. Confirm the transaction in MetaMask

### 5.3 View Student Information

- Your marks, rank, and preferences should be displayed
- The system shows the current status

## 🏆 Step 6: Run Seat Allocation

### 6.1 Switch Back to Admin Wallet

1. In MetaMask, switch back to the admin wallet
2. Refresh the page
3. Ensure you see "👑 Admin" role

### 6.2 Run Allocation

1. In the Admin Dashboard, click "🏆 Run Seat Allocation"
2. Confirm the transaction in MetaMask
3. Wait for the transaction to complete
4. You should see "Seat allocation completed successfully!"

### 6.3 Release Results

1. Click "📢 Release Results"
2. Confirm the transaction in MetaMask
3. Wait for the transaction to complete
4. You should see "Results released successfully!"

## 👀 Step 7: View Results

### 7.1 Check System Status

- **Allocation Completed**: ✅ Completed
- **Results Released**: ✅ Released

### 7.2 View Student Results

1. Switch to a student wallet
2. Refresh the page
3. In the Student Dashboard, you should see:
   - Your allocated college
   - Congratulations message with college details

### 7.3 Public View

- Anyone can view all results in the "Public Results" section
- All student allocations are visible
- College fill rates are displayed

## 🔍 Troubleshooting

### Common Issues

1. **"MetaMask is not installed"**
   - Install MetaMask browser extension

2. **"Please switch to Monad testnet"**
   - Add Monad testnet to MetaMask
   - Ensure correct RPC URL and Chain ID

3. **"Only admin can call this function"**
   - Ensure you're using the admin wallet
   - Check if admin wallet is correctly set in contract

4. **"Student does not exist"**
   - Verify student address is correct
   - Check if student was added to contract

5. **"Preferences already set"**
   - Students can only set preferences once
   - Wait for allocation to complete

6. **"Allocation already completed"**
   - Allocation can only run once
   - Use reset function if needed

### Debug Commands

Open browser console (F12) and check for:
- Contract connection status
- User role verification
- Transaction errors
- Network connection issues

## 📊 Testing Checklist

- [ ] Contract deployed successfully
- [ ] Admin wallet connected and verified
- [ ] All 20 students added to contract
- [ ] Student preferences submitted
- [ ] Seat allocation completed
- [ ] Results released
- [ ] Students can view their allocations
- [ ] Public can view all results

## 🚀 Next Steps

1. **Test with different student wallets**
2. **Verify all college capacities and fill rates**
3. **Test edge cases (duplicate preferences, invalid data)**
4. **Deploy to production when ready**
5. **Add IPFS integration for large files (future enhancement)**

## 📞 Support

If you encounter issues:
1. Check browser console for error messages
2. Verify MetaMask network settings
3. Ensure sufficient test tokens for gas
4. Check contract deployment status on Monad explorer

---

**🎉 Congratulations! Your MeritChain dApp is now running on Monad testnet!**
