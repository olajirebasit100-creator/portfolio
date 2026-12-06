function Arrow({ down = false }) {
  return (
    <img
      className={down ? 'arrow arrow-down' : 'arrow'}
      src={`${import.meta.env.BASE_URL}right-arrow.png`}
      alt=""
      aria-hidden="true"
    />
  )
}

export default Arrow
