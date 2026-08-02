function initCounters() {


    const counters =
        document.querySelectorAll(".counter");



    counters.forEach(counter => {


        const target =
            Number(counter.dataset.target);



        let current = 0;



        const speed =
            target / 100;



        const update = () => {


            current += speed;



            if (current < target) {

                counter.innerText =
                    Math.floor(current)
                        .toLocaleString("pt-BR");


                requestAnimationFrame(update);


            } else {


                counter.innerText =
                    target.toLocaleString("pt-BR");


            }



        }


        update();



    });


}