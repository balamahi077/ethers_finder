
import React, { useEffect, useState } from 'react';
import webmodal from 'web3modal';
import { ethers } from 'ethers';
import Image from 'next/image';

import imageEth from '../logo.png'
import creater from '../finder.png'


const Home = () => {

  const [currentAccount, setCurrentAccount] = useState("");
  const [connect, setConnect] = useState(false);
  const [balance, setBalance] = useState("");

  const failMessage = "Place install MetaMask & connect your MetaMask wallent";
  const successMessage = "Your Account Successfully connected to MetaMask";

  const INFURA_ID = "651d8a78af324b7795285a7005200d83";
  const provider = new ethers.providers.JsonRpcProvider(
    `https://mainnet.infura.io/v3/${INFURA_ID}`
  );

  const checkIfWalletConnected = async () => {
    if (!window.ethereum) return;

    const accounts = await window.ethereum.request({ method: "eth_accounts"})
    // console.log(accounts); 

    if(accounts.length){
      setCurrentAccount(accounts[0])
    }else{
      // return failMessage;
      console.log("Fail")
    }


    const address = "0xE0e132c9F9a5a67dCc3f807C37C2Dd2E7C1A4e65";

    // const balance = await provider.getBalance(accounts[0]);
    const balance = await provider.getBalance(address);
    const showBalance = `${ethers.utils.formatEther(balance)} ETH\n`;
    // console.log(showBalance);
    setBalance(showBalance);

  };

  const cWallet = async()=>{
    if(!window.ethereum) return console.log(failMessage);

    const accounts = await window.ethereum.request({method: "eth_requestAccounts"})

    setCurrentAccount(accounts[0]);

    window.location.reload();
  }


  useEffect(() => {
    checkIfWalletConnected();
  });

  useEffect(() => {
    async function accountChanged() {
      window.ethereum.on("accountsChanged", async function() {
        const accounts = await window.ethereum.request({
          method: "eth_accounts",
        });
        if(accounts.length){
          setCurrentAccount(accounts[0])
        }else{
          window.location.reload();
        }
      });
    }
    accountChanged();
  }, []);


  return (
    <div className="card-container">
      {!currentAccount ? "" : <span className="pro">PRO</span>}
      <Image src={creater} alt='Profile' width={80} height={80} />
      <h3>Check Ethereum Balance</h3>
      
      {!currentAccount ?(
        <div>
          <div className="message">
            <p>{failMessage}</p>
          </div>

          <Image src={imageEth} alt='Ethereum Logo' width={100} height={100}/>
          <p>Welcome to Ether account balance checker</p>
        </div>

      ) : (
        
        <div>
          <h6>Verified <span className= "tick">&#10004;</span></h6>
          <p>
            Ether account and balance Checker <br/> find account details
          </p>
          <div className="buttons">
            <button className="primary ghost" onClick={()=> {}}>
              Ether Account Details
              </button>
          </div>
        </div>
      )}
      {!currentAccount && !connect ?(
        <div className="buttons">
          <button className="primary" onClick={()=> cWallet()}> Connect Wallet</button>
        </div>

      ) : (
        <div className="skills">
          <h6>Your Ether</h6>
          <ul>
            <li>Account</li>
            <li>{currentAccount}</li>
            <li>Balance</li>
            <li>{balance}</li>

          </ul>
        </div>
      )}
    </div>
  );
};

export default Home