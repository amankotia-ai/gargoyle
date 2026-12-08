import { Helmet } from 'react-helmet-async';
import '../home/home.css';
import { meta } from '../home/content';
import Story from '../home/Story';

/* The home page answers a buyer's questions in order, as one story told around one house: what is this (hero),
   what do you install (systems), what will my house do (a day in four rooms, noon to night), what will it cost
   and how does it happen (the house opened as a plan), why trust you (proof), then reading for later (journal).
   The house stays on screen for the whole page (home/Story) and the Night footer follows on its night ground. */
export default function Home() {
  return (
    <>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
      </Helmet>
      <Story />
    </>
  );
}
