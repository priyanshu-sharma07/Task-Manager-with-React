function TextArea({ label, type, placeholder, register }) {
  return (
    <div class="flex flex-col gap-1 my-2">
      <label className="font-semibold capitalize">{label}</label>
      <textarea
        type={type}
        placeholder={placeholder}
        {...register(label)}
        className=" px-3 py-2 invalid:border-pink-500 invalid:text-pink-600 focus:border-sky-500 focus:outline focus:outline-sky-500 focus:invalid:border-pink-500 focus:invalid:outline-pink-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20 bg-gray-100 rounded border-1 border-gray-300"
      ></textarea>
    </div>
  );
}

export default TextArea;