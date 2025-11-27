import { useState } from "react"

export const usePassWord=()=>{
    const [password,setPassword]=useState("");
    const handleCopy=async ()=>{
        await navigator.clipboard.writeText(password)
        alert("password copied");
    }
    const generatePassword=(length,checkPoints)=>{
        let availableChar="";
        let pass="";
        checkPoints.forEach((check)=>{
            if(check.state){
                switch(check.title){
                    case "upperCase Letter":
                        availableChar+="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
                        break;
                    case "lowerCase Letter":
                        availableChar+="ABCDEFGHIJKLMNOPQRSTUVWXYZ".toLowerCase();
                        break;
                    case "numbers":
                        availableChar+="0123456789";
                        break;
                    case "Special character":
                        availableChar+="!@#$%&";
                        break;
                }
            }
        })
        for(let i=0;i<length;i++){
            pass+=availableChar.at(Math.floor(Math.random()*availableChar.length));
        }
        setPassword(pass);
    }
    return [password,generatePassword,handleCopy];
}