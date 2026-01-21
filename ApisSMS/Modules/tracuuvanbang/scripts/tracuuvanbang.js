/*----------------------------------------------
--Author: nnthuong
--Phone: 01692602793
--Date of created: 17/05/2018
--Input: 
--Output:
--API URL: SMS_DoiTuong
--Note:
--Updated by:
--Date of updated:
----------------------------------------------*/
function TraCuuVanBang() { };
TraCuuVanBang.prototype = {
    valid_DT: [],
    html_DT: {},
    input_DT: {},
    init: function () {
        var me = this;
        /*------------------------------------------
		--Discription: Initial system
		-------------------------------------------*/
        edu.system.page_load();
        /*------------------------------------------
		--Discription: config TraCuuVanBang
		-------------------------------------------*/
        $(".input-group-addon").click(function () {
            $("#content_search").slideToggle();
        });
    },
    /*------------------------------------------
	--Discription: Hàm chung DoiTuong
	-------------------------------------------*/
}