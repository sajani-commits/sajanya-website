const paths = {
  user: "M8 8a3 3 0 100-6 3 3 0 000 6zM2.5 14c.8-3 3-4 5.5-4s4.7 1 5.5 4",
  briefcase: "M2 5h12v9H2zM6 5V2.5h4V5M2 9h12",
  grid: "M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z",
  document: "M3 2h10v12H3zM5.5 5h5M5.5 8h5M5.5 11h3",
  mail: "M2 3.5h12v9H2zM2 4l6 5 6-5",
  phone: "M4 2h2.5l1 3L6 6.2c.8 1.8 2 3 3.8 3.8L11 8.5l3 1V12c0 1-1 2-2 2C6 13.5 2.5 10 2 4c0-1 1-2 2-2z",
  pin: "M8 14s5-4.5 5-8A5 5 0 003 6c0 3.5 5 8 5 8zM8 8a2 2 0 100-4 2 2 0 000 4z",
  download: "M8 1v9M4 6.5l4 4 4-4M2 14h12",
  chat: "M2 2h12v9H6l-4 3zM5 5h6M5 8h4",
  check: "M2.7 8.3l3.6 3.7 7-7.3",
};

export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 16 16" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
