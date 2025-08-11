import { useState, useCallback } from 'react';

export interface WalletConnection {
  address: string | null;
  isConnected: boolean;
  chainId: number | null;
}

export const useWallet = () => {
  const [wallet, setWallet] = useState<WalletConnection>({
    address: null,
    isConnected: false,
    chainId: null,
  });

  const [isConnecting, setIsConnecting] = useState(false);

  const connectWallet = useCallback(async (walletType: string) => {
    setIsConnecting(true);
    
    try {
      // Simulate wallet connection
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock wallet connection
      setWallet({
        address: '0x1234...abcd',
        isConnected: true,
        chainId: 41454, // Monad testnet chain ID
      });
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnectWallet = useCallback(() => {
    setWallet({
      address: null,
      isConnected: false,
      chainId: null,
    });
  }, []);

  return {
    wallet,
    isConnecting,
    connectWallet,
    disconnectWallet,
  };
};