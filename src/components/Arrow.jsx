function Arrow({ down = false }) {
  return (
    <img
      className={down ? 'arrow arrow-down' : 'arrow'}
      src="/right-arrow.png"
      alt=""
      aria-hidden="true"
    />
  )
}

export default Arrow
