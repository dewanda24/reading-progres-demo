// Simulasi server dummy (sementara di memory global)
let serverData = [];

export const getServerData = () => serverData;
export const setServerData = (data) => {
  serverData = data;
};
