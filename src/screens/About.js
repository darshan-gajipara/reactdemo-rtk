import React, { useContext } from "react";
import Title from "../components/Title";
import { store } from "../store/store";
import { incrementByAmount, incrementByone } from "../store/reducer";
import { useSelector } from "react-redux";
import { CountContext } from "../context/CountContext";
// import List from "../components/list";

function About() {

    const value = useSelector(state => state.value)
    const { count, setCount } = useContext(CountContext)

    const increment = () => {
        setCount(count + 1);
    }

    return (
        <div className="m-3">
            <h2 className="text-2xl p-2">value : {value}</h2>
            <button className='h-8 bg-blue-700 text-white rounded-full text-base px-5 mx-2' onClick={() => {
                store.dispatch(incrementByAmount(5));
                console.log("state updated !")
            }}>add by 5</button>

            <button className='h-8 bg-blue-700 text-white rounded-full text-base px-5 mx-2' onClick={() => {
                store.dispatch(incrementByone());
                console.log("state updated !")
            }}>add by 1</button>

            <h2 className="text-2xl text-rose-500 m-3">context value : {count}</h2>
            <button className='h-8 bg-green-300 text-zinc-900 rounded-full text-base px-5 mx-2' onClick={increment} >add contect value</button>
            <Title name="test 1" clgname={"clg 1"} schoolname={"sch 1"} />
            <Title name="test 2" clgname={"clg 2"} schoolname={"sch 2"} />
            <Title name="test 3" clgname={"clg 3"} schoolname={"sch 3"} />
            {/* <List /> */}
        </div>
    )

}

export default About;