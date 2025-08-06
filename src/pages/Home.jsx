import Layout from "../components/layout/Layout";
import Section from "../section/Section";

const experiences = [
  `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsa
            impedit, iure vero animi quibusdam veritatis illum! Architecto
            explicabo nisi placeat dolorum tempora aliquam quas laborum, alias
            obcaecati accusantium fugiat sit?`,
  `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsa
            impedit, iure vero animi quibusdam veritatis illum! Architecto
            explicabo nisi placeat dolorum tempora aliquam quas laborum, alias
            obcaecati accusantium fugiat sit?`,
  `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsa
            impedit, iure vero animi quibusdam veritatis illum! Architecto
            explicabo nisi placeat dolorum tempora aliquam quas laborum, alias
            obcaecati accusantium fugiat sit?`,
];

const education = [
  `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsa
            impedit, iure vero animi quibusdam veritatis illum! Architecto
            explicabo nisi placeat dolorum tempora aliquam quas laborum, alias
            obcaecati accusantium fugiat sit?`,
  `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsa
            impedit, iure vero animi quibusdam veritatis illum! Architecto
            explicabo nisi placeat dolorum tempora aliquam quas laborum, alias
            obcaecati accusantium fugiat sit?`,
  `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsa
            impedit, iure vero animi quibusdam veritatis illum! Architecto
            explicabo nisi placeat dolorum tempora aliquam quas laborum, alias
            obcaecati accusantium fugiat sit?`,
  `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsa
            impedit, iure vero animi quibusdam veritatis illum! Architecto
            explicabo nisi placeat dolorum tempora aliquam quas laborum, alias
            obcaecati accusantium fugiat sit?`,
  `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsa
            impedit, iure vero animi quibusdam veritatis illum! Architecto
            explicabo nisi placeat dolorum tempora aliquam quas laborum, alias
            obcaecati accusantium fugiat sit?`,
];

function Home() {
  return (
    <Layout>
      <Section title="Experiences" items={experiences} />
      <Section title="Education" items={education} />
    </Layout>
  );
}

export default Home;
