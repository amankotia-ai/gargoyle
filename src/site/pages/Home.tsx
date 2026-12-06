import { Helmet } from 'react-helmet-async';
import '../home/home.css';
import { meta } from '../home/content';
import Hero from '../home/Hero';
import Rooms from '../home/Rooms';
import Systems from '../home/Systems';
import Estimate from '../home/Estimate';
import Proof from '../home/Proof';
import Journal from '../home/Journal';

/* The home page answers a buyer's questions in order: what is this (hero), what will my house do (rooms),
   what do you install (systems), what will it cost and how does it happen (estimate and how it works, on
   cream), why trust you (proof), then reading for later (journal). The house itself appears once, in the hero;
   every later section is words and line drawings, and the footer ends on its line elevation. */
export default function Home() {
  return (
    <>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
      </Helmet>
      <Hero />
      <Rooms />
      <Systems />
      <Estimate />
      <Proof />
      <Journal />
    </>
  );
}
