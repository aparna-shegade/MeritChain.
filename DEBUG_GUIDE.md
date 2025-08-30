# 🐛 MeritChain Debugging Guide

## Monad Testnet Connection Issues

If you're experiencing connection failures to Monad testnet, follow this debugging guide step by step.

## 🔍 Quick Diagnosis

### 1. Check Your Current Configuration
- **Chain ID**: Should be `10143` (not 1337)
- **RPC URL**: Should be `https://rpc.testnet.monad.xyz`
- **Network Name**: Should be "Monad Testnet"

### 2. Test Network Connection
Open `test.html` in your browser to run diagnostic tests:
- Test MetaMask connection
- Test Monad testnet connection
- Add Monad network to MetaMask if needed

## 🚨 Common Issues & Solutions

### Issue 1: "Failed to connect" Error
**Symptoms**: App shows connection failure messages
**Causes**: 
- Wrong network configuration
- MetaMask not connected to Monad testnet
- Contract address not set correctly

**Solutions**:
1. ✅ Verify chain ID is `10143` in all config files
2. ✅ Use the test page to add Monad testnet to MetaMask
3. ✅ Ensure you're connected to Monad testnet in MetaMask
4. ✅ Check that contract address is set (not 0x0000...)

### Issue 2: Wrong Network in MetaMask
**Symptoms**: MetaMask shows different network (Ethereum, Polygon, etc.)
**Solutions**:
1. Click the network dropdown in MetaMask
2. Select "Monad Testnet" if available
3. If not available, use the "Add Monad to MetaMask" button in test.html
4. Or manually add network with these details:
   - Network Name: `Monad Testnet`
   - RPC URL: `https://rpc.testnet.monad.xyz`
   - Chain ID: `10143`
   - Currency Symbol: `MONAD`
   - Block Explorer: `https://explorer.testnet.monad.xyz`

### Issue 3: Contract Not Found
**Symptoms**: "Contract not found" or similar errors
**Solutions**:
1. ✅ Verify contract is deployed to Monad testnet
2. ✅ Update `CONTRACT_ADDRESS` in `config.js` and `app.js`
3. ✅ Copy contract ABI from Remix after compilation
4. ✅ Ensure contract address starts with `0x` and is 42 characters long

### Issue 4: Transaction Failures
**Symptoms**: Transactions fail or revert
**Solutions**:
1. ✅ Ensure you have MONAD tokens for gas fees
2. ✅ Check if you're the admin (for admin functions)
3. ✅ Verify contract state (allocation not completed, etc.)
4. ✅ Check browser console for detailed error messages

## 🧪 Testing Steps

### Step 1: Basic Connection Test
1. Open `test.html` in your browser
2. Click "Test MetaMask Connection"
3. Verify MetaMask is installed and accessible

### Step 2: Network Test
1. Click "Test Monad Testnet"
2. Check if you're on the correct network
3. If not, proceed to Step 3

### Step 3: Add Network
1. Click "Add Monad to MetaMask"
2. Approve the network addition in MetaMask
3. Switch to Monad Testnet in MetaMask
4. Re-test the connection

### Step 4: Contract Test
1. Open the main app (`index.html`)
2. Connect your wallet
3. Check if contract functions are accessible
4. Try a simple read function first

## 🔧 Configuration Files to Check

### 1. `config.js`
```javascript
const CONFIG = {
    CONTRACT_ADDRESS: "0x...", // Your deployed contract address
    CHAIN_ID: 10143, // Must be 10143
    MONAD_RPC_URL: "https://rpc.testnet.monad.xyz",
    // ... other config
};
```

### 2. `hardhat.config.js`
```javascript
networks: {
    monad: {
        url: "https://rpc.testnet.monad.xyz",
        chainId: 10143, // Must be 10143
        // ...
    }
}
```

### 3. `app.js`
- Ensure CONFIG is loaded from `config.js`
- Check that network switching logic is working
- Verify contract ABI is loaded

## 📱 MetaMask Setup

### Manual Network Addition
If automatic network addition fails:

1. Open MetaMask
2. Click network dropdown
3. Click "Add Network"
4. Enter these details:
   - **Network Name**: Monad Testnet
   - **New RPC URL**: https://rpc.testnet.monad.xyz
   - **Chain ID**: 10143
   - **Currency Symbol**: MONAD
   - **Block Explorer URL**: https://explorer.testnet.monad.xyz

### Get Testnet MONAD
1. Visit Monad testnet faucet (if available)
2. Or ask in Monad Discord/Telegram
3. Ensure you have enough for gas fees

## 🚀 Deployment Verification

### Check Contract Deployment
1. Verify contract address on Monad explorer
2. Ensure contract is verified (if applicable)
3. Test basic contract functions in Remix
4. Verify admin wallet is set correctly

### Contract Address Format
- Must start with `0x`
- Must be 42 characters long
- Must be deployed to Monad testnet (chain ID 10143)

## 📊 Debug Information

### Browser Console
Check browser console for:
- Network connection errors
- Contract interaction errors
- MetaMask permission errors
- JavaScript runtime errors

### MetaMask Logs
1. Open MetaMask
2. Go to Settings → Advanced
3. Enable "Show incoming transactions"
4. Check for failed transactions

### Network Status
The app now shows:
- Current network status
- Network switching button
- Real-time network updates

## 🆘 Still Having Issues?

If you're still experiencing problems:

1. **Check the test page** (`test.html`) for specific error messages
2. **Verify MetaMask version** (should be latest)
3. **Clear browser cache** and refresh
4. **Check if Monad testnet is operational**
5. **Verify your wallet address has permissions** for the contract

## 📞 Support Resources

- **Monad Documentation**: https://docs.monad.xyz/
- **Monad Discord**: Check for testnet status
- **Monad Explorer**: https://explorer.testnet.monad.xyz
- **Contract Address**: Verify your contract is deployed and accessible

---

**Remember**: The key is ensuring you're connected to the correct network (Chain ID: 10143) and that your contract is properly deployed and configured.
