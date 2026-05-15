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
