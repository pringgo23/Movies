// server/utils/apiMap.ts

// tambahkan api baru dan mapping disini
export const API_MAPPING: Record<string, string> = {
  //Hdesk api
  "/authentication/login": "/corporate/userLogin",
  "/authentication/logout": "/corporate/userLogout",

  //master api
  "/corporate/mainAccount": "/master/GL/glMainAccount",
  "/corporate/mainAccount/add": "/master/GL/glMainAccountAdmin",
};

// Fungsi untuk resolve path backend berdasarkan mapping
export const resolveBackendPath = (publicPath: string): string => {
  const [pathOnly, queryString] = publicPath.split("?");
  let targetPath = pathOnly;
  if (API_MAPPING[pathOnly]) {
    targetPath = API_MAPPING[pathOnly];
  }
  return queryString ? `${targetPath}?${queryString}` : targetPath || "";
};
