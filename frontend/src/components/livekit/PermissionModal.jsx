export default function PermissionModal({ onAllow }) {
  const handleAllow = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      onAllow();
    } catch (err) {
      console.error("Permission denied:", err);
      alert("You must allow camera and microphone access to join the classroom.");
    }
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg w-96 text-center">
        <h2 className="text-xl font-bold mb-2">Join Classroom</h2>
        <p className="text-gray-600 mb-4">
          Please allow camera and microphone access to participate in the class.
        </p>
        <button
          onClick={handleAllow}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
        >
          Allow & Join
        </button>
      </div>
    </div>
  );
}
