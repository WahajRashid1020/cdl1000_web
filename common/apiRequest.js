import axios from "axios";
import { Modal } from "antd";
import CustomerModal from "./CustomerModal";
const apiRequest = async function (url, options) {
  const onSuccess = (response) => {
    // log each request response
    return response;
  };
  const onError =async (error) => {
    if (
      error?.response?.status === 400 ||
      error?.response?.status === 404 ||
      error?.response?.status === 403
    ) {
      if (options?.url === "customer") {
        return false;
      } else {
        const message =
          error?.response?.data?.detail?.message ||
          error?.response?.data?.message ||
          error?.response?.data?.data?.message;
        // Only surface a modal when the server actually returned a message.
        // Prevents empty "Error" pop-ups when the backend is unreachable.
        if (message) {
          Modal.error({ title: "Error", content: message });
        }
      }
    } else if (error?.response?.status === 304) {
      return error?.response?.status;
    } else if (error?.response?.status === 302) {
      Modal.warning({
        title: "Warning",
        content: error?.response?.data?.detail?.message
          ? error?.response?.data?.detail?.message
          : error?.response?.data?.message,
      });
    } else if (error?.response?.status === 401) {
      await localStorage.removeItem("@token")
      await localStorage.removeItem("@user")
      window.location.reload()
      // Modal.error({
      //   title: "Error",
      //   content: error?.response?.data?.detail?.message
      //     ? error?.response?.data?.detail?.message
      //     : error?.response?.data?.message,
      // });
    } else if (error?.response?.status === 500) {
      if (!error.response.data?.error) {
        Modal.error({
          title: "Error",
          content: `Appologies! There is something on our side. We're working on it`,
        });
      } else {
        return error.response;
      }
    }
    return false;
  };

  return axios({
    baseURL: url,
    ...options,
  })
    .then(onSuccess)
    .catch(onError);
};
export default apiRequest;
