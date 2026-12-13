import { createContext, useCallback, useContext, useState } from "react";
import { BrowserProvider } from "ethers";
import toast from "react-hot-toast";

// Wallet states: "disconnected" | "connecting" | "connected"
const WalletContext = createContext(null);

export function WalletProvider({ children }) {
  const [walletState, setWalletState] = useState("disconnected");
  const [address, setAddress]         = useState("");
  const [error, setError]             = useState("");

  const connect = useCallback(async () => {
    if (!window.ethereum) {
      const msg = "MetaMask is not installed. Please install it to connect a wallet.";
      setError(msg);
      toast.error(msg);
      return;
    }
    try {
      setWalletState("connecting");
      setError("");
      const provider = new BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      if (accounts.length > 0) {
        setAddress(accounts[0]);
        setWalletState("connected");
      }
    } catch {
      setWalletState("disconnected");
      setError("Wallet connection was rejected.");
    }
  }, []);

  const disconnect = useCallback(() => {
    setAddress("");
    setWalletState("disconnected");
    setError("");
  }, []);

  /** Returns a truncated address like 0x1234...abcd */
  const shortAddress = address
    ? `${address.slice(0, 6)}...${address.slice(-4)}`
    : "";

  return (
    <WalletContext.Provider
      value={{ walletState, address, shortAddress, error, connect, disconnect }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  return useContext(WalletContext);
}
