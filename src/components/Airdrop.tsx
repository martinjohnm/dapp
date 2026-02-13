import { useConnection, useWallet } from "@solana/wallet-adapter-react"


export const Airdrop = () => {
    
    const wallet = useWallet();
    const { connection } = useConnection();

    function requestAirDrop() {
        
    }

    return <div>
        <input type="text" placeholder="Amount" />
        <button onClick={requestAirDrop}>Send airdrop</button>
    </div>
}