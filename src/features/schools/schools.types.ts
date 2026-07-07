// Domain model for a public school. classesCount is derived by the API when
// listing schools, so the UI can show how many classes each one has.
export interface School {
  id: string;
  name: string;
  address: string;
  classesCount: number;
}

// Fields the user fills in when creating or editing a school.
export interface SchoolInput {
  name: string;
  address: string;
}
