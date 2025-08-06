function Section({ title, items }) {
  const itemArray = items.map((item) => <li>{item}</li>);
  return (
    <>
      <h3>{title}</h3>
      <ul>{itemArray}</ul>
    </>
  );
}

export default Section;
