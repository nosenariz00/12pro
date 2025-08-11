import React from 'react';
import { Gamepad2, LogOut } from 'lucide-react';

interface HeaderProps {
  walletAddress: string | null;
  isConnected: boolean;
  onDisconnect: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  walletAddress,
  isConnected,
  onDisconnect,
}) => {
  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <header className="bg-black/20 backdrop-blur-sm border-b border-purple-500/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-lg flex items-center justify-center">
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Monad Gaming</h1>
              <p className="text-sm text-gray-400">NFT × Gaming Experience</p>
            </div>
          </div>

          {/* Wallet Info */}
          {isConnected && walletAddress && (
            <div className="flex items-center space-x-4">
              <div className="bg-purple-900/30 rounded-lg px-4 py-2 border border-purple-500/30">
                <div className="text-sm text-gray-400">Connected</div>
                <div className="text-white font-mono">{formatAddress(walletAddress)}</div>
              </div>
              
              <button
                onClick={onDisconnect}
                className="p-2 bg-red-900/30 hover:bg-red-900/50 text-red-400 rounded-lg border border-red-500/30 transition-colors"
                title="Disconnect Wallet"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};