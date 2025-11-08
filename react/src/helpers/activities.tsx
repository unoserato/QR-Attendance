const activitiesList = [
  {
    id: 1,
    eventID: 1,
    name: "Basketball",
  },
  {
    id: 2,
    eventID: 1,
    name: "Volleyball",
  },
  {
    id: 3,
    eventID: 2,
    name: "Chess",
  },
];

// Pure function (no hooks)
export function getActivitiesByID(id: number) {
  return activitiesList.filter((act) => act.eventID === id);
}

export default activitiesList;
