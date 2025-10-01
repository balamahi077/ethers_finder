
import React, { useEffect, useState } from 'react';
import webmodal from 'web3modal';
import { ethers } from 'ethers';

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


    const address = "0x4838B106FCe9647Bdf1E7877BF73cE8B0BAD5f97";

    // const balance = await provider.getBalance(accounts[0]);
    const balance = await provider.getBalance(address);
    const showBalance = `${ethers.utils.formatEther(balance)}`;
    console.log(showBalance);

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


  return (
    
    <div>
      
      <h1>
        Welcome Bala
      </h1>

    </div>
  )
}

export default Home