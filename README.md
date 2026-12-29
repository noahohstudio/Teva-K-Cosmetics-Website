# Teva K Cosmetics

The website of Teva K Cosmetics, a Canadian distributor of Korean skincare. Plain HTML, CSS and JavaScript, with nothing to install or build.

## Look at it

From this folder:

    python3 -m http.server 4181

Then open http://localhost:4181.

## Enquiries

The two forms at the foot of the page send through [Web3Forms](https://web3forms.com), which turns each one into an email.

1. Make an access key on web3forms.com for the address enquiries should go to.
2. Put it in `atoms/start.js`, in the line that starts with `const MAIL`.

The key is meant to be public. Until there is one, the forms say so and send nothing.

© Teva K Cosmetics. All rights reserved. Product names, photographs and brand marks belong to their owners.
