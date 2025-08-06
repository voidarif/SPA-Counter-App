import {useState, useEffect} from 'react';
import * as DateFns from 'date-fns'
import Layout from "../components/layout/Layout";


function getTimes(date){
    return {
        hours: DateFns.getHours(date),
        minutes: DateFns.getMinutes(date),
        seconds: DateFns.getSeconds(date),
    }
}


function ClockPage(){
    const [date, setDate] = useState(new Date());

    useEffect(()=>{
        setTimeout(()=>{
            setDate(new Date());
        },1000);
    },[date]);

    const time = getTimes(date);

    return (
        <Layout>
            <h1>Clock</h1>

            <h1>{time.hours < 10 ? `0${time.hours}` : time.hours}: {time.minutes < 10 ? `0${time.minutes}` : time.minutes}: {time.seconds < 10 ? `0${time.seconds}` : time.seconds}</h1>
        </Layout>
    )
}

export default ClockPage;