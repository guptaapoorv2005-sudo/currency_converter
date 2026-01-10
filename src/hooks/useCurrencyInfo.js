import {useEffect, useState} from "react"

function useCurrencyInfo(currency){
    const [data,setData]=useState({});
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res)=>res.json())
        .then((res)=>{setData(res[currency])})
    },[currency])
    return data;
}

export default useCurrencyInfo;

//Mounting = when a component is created and inserted into the DOM for the first time
/*When React renders <App /> for the first time:
1.React calls the component function
2.useState initial values are created
3.JSX is converted to Virtual DOM
4.DOM nodes are created and attached
5.useEffect(..., []) runs

✅ This entire process is called mounting */

//Unmounting = when a component is removed from the DOM
/*When React removes a component:
1.Component disappears from the screen(maanle conditional rendering kar rakhi hai ek component ki, pehle condition true thi toh component mount ho gya phir baad mai koi state change hui ya kuch hua toh condition false ho gayi aur component remove ho gya)
2.All its state is destroyed
3.Cleanup functions of useEffect are executed */

//MISCONCEPTIONS in this code

//App mai jab bhi koi state change hogi useCurrencyInfo call hoga lekin useEffect har baar nhi chalega agar currency change nhi hogi toh
//kyunki useEffect dependency ki previous values ko internally stored rakhta hai
//useEffect runs once when the component is mounted(initial render), and then runs again only when one of its dependencies changes.
/*agar kisi component ka function dubara call hua hai, i.e. component is re-rendered useEffect will remember its old dependency value 
and run only if the dependency has changed*/
//agar component unmount ho gya toh phir Cleanup functions of useEffect are executed and the previous dependency values are deleted

/*toh kisi bhi state(other than currency) ke change hone pe useCurrencyInfo call hoga but useEffect nhi chalega toh phir jo data
return hoga vo empty object ho jayega? */
//Nhi, aisa nhi hoga jo data pehle tha vahi data return hoga because:
//A state is initialized only when a component is mounted, & on every re-render of the component React preserves the previous state value.
//When React renders a component for the first time (mount):
    //const [data,setData]=useState({})
    //React stores data = {} internally
//when setData(res[currency]) is called React stores data = res[currency]
//when useCurrency info will be called again, i.e. on every re-render:
    //React does not re-run the initializer
    //React retrieves the stored value