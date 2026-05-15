<<<<<<< HEAD
export const useUnityMessage = () => {
  const sendMessageToUnity = (objectName: string, methodName: string, value: any) => {
    if (window.unityInstance) {
      window.unityInstance.SendMessage(objectName, methodName, JSON.stringify(value));
    }
  };

  // 유니티에서 웹으로 보낸 메시지를 수신하는 핸들러 로직 등
  return { sendMessageToUnity };
};
=======
type UnityInstance = {
  SendMessage: (objectName: string, methodName: string, value: string) => void;
};

declare global {
  interface Window {
    unityInstance?: UnityInstance;
  }
}

export const useUnityMessage = () => {
  const sendMessageToUnity = (
    objectName: string,
    methodName: string,
    value: unknown
  ) => {
    window.unityInstance?.SendMessage(
      objectName,
      methodName,
      JSON.stringify(value)
    );
  };

  return { sendMessageToUnity };
};
>>>>>>> origin/hmh
