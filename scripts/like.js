const likeButtons = document.querySelectorAll('.card__like-button');

likeButtons.forEach((likeButton) => {
  const actions = likeButton.closest('.card__actions');
  const iconButton = actions.querySelector('.card__icon-button');
  const heart = iconButton.querySelector('.like-icon');
  const buttonText = likeButton.querySelector('.button__text');

  function toggleLike() {
    const isLiked = heart.classList.toggle('is-liked');

    iconButton.setAttribute('aria-pressed', String(isLiked));
    buttonText.textContent = isLiked ? 'Unlike' : 'Like';
  }

  iconButton.addEventListener('click', toggleLike);
  likeButton.addEventListener('click', toggleLike);
});
