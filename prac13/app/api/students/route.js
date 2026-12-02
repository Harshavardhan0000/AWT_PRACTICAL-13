
export async function GET() {
  const students = [
    {
      id: 1,
      name: "Harsha",
      course: "CS"
    },
    {
      id: 2,
      name: "Aravind",
      course: "CSE"
    }
  ];

  return Response.json(students);
}
