import axios from 'axios';
export const theaterApi=axios.create({baseURL:import.meta.env.VITE_THEATER_API||'http://localhost:8080'});
export const customerApi=axios.create({baseURL:import.meta.env.VITE_CUSTOMER_API||'http://localhost:8083'});
export const dataOf=r=>{const d=r?.data;return d?.data??d?.content??d?.response??d};
export const messageOf=e=>e?.response?.data?.message||e?.response?.data?.description||e.message||'Request failed';
export async function movies(){const d=dataOf(await theaterApi.get('/theater/movie/all'));return Array.isArray(d)?d:d?.data||[]}
export async function shows(title,language,date){const d=dataOf(await theaterApi.get('/customer/buytickets',{params:{moviename:title,language,date}}));return Array.isArray(d)?d:d?.data||[]}
export async function seats(showId){return dataOf(await customerApi.get('/customer/selectseat',{params:{showId}}))||[]}
